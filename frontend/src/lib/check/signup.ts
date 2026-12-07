import type { HTTPResponse, Page } from "puppeteer-core";
import { randomBytes } from "node:crypto";
import { launchBrowser } from "./browser";
import { clip, crashes, open, preparePage, screenshot, shortUrl, withTimeout, type Tab } from "./run";

/**
 * O teste de cadastro: abre o app, encontra o formulário de cadastro, preenche com uma conta de teste
 * nova, envia e diz se a conta foi criada. Diferente do /check, este teste ENVIA um formulário e cria uma
 * conta de verdade no app; por isso só roda depois que o dono provou que o site é dele (ver signup-verify.ts).
 *
 * Regras que não mudam:
 * - nunca resolve CAPTCHA: com CAPTCHA na página, para e diz o que encontrou;
 * - só clica no botão de enviar do formulário de cadastro (nada de "Continue with Google", nada fora do formulário);
 * - a conta usa um e-mail @getpublishub.com que aparece no relatório, para o dono apagar depois.
 */

export type SignupVerdict = "pass" | "fail" | "unclear" | "blocked" | "not_found";

export interface SignupStep {
  label: string;
  ok: boolean;
  detail?: string;
}

export interface SignupResult {
  verdict: SignupVerdict;
  /** Uma frase sobre o resultado. */
  summary: string;
  steps: SignupStep[];
  /** A página em que o formulário foi encontrado. */
  signupUrl: string | null;
  /** Onde o app levou a pessoa depois de enviar. */
  finalUrl: string | null;
  /** O e-mail da conta de teste (o dono pode apagá-la depois). */
  testEmail: string;
  /** A mensagem de erro que o app mostrou na tela, se mostrou. */
  visibleError: string | null;
  /** Pedidos que falharam depois do envio (método, status e URL). */
  failedRequests: string[];
  /** Erros de JavaScript depois do envio. */
  jsErrors: string[];
  screenshots: { form?: string; after?: string };
  durationMs: number;
}

/** Links que levam ao cadastro, no endereço ou no texto. */
const SIGNUP_LINK = /sign-?up|register|create.?(an.?)?account|get.?started|join|start.?free|try.?(it.?)?free|criar.?conta|cadastr/i;
/** Texto que mostra que a conta foi criada (ou que falta só confirmar o e-mail). */
const SUCCESS_TEXT =
  /check your (e-?mail|inbox)|verify your (e-?mail|account)|confirm your (e-?mail|account)|confirmation (e-?mail|link)|we('ve| have)? sent|welcome|account (was |has been )?(created|ready)|you('re| are) (in|all set|signed up)|thanks for signing up|thank you for (signing up|registering)|onboarding|dashboard|verifique seu e-?mail|bem-vind/i;

/** O prazo de cada parte. O total cabe nos 60 s da função. */
const SUBMIT_WAIT_MS = 12000;

/**
 * Marca os campos do formulário de cadastro com data-pu-field e o botão com data-pu-submit, e conta o que achou.
 * Vai como texto para a página (o mesmo motivo do READ_FACTS em run.ts: nenhum helper do compilador entra aqui).
 */
const MARK_FORM = `(() => {
  const visible = (el) => { const r = el.getBoundingClientRect(); const s = getComputedStyle(el); return r.width > 0 && r.height > 0 && s.visibility !== "hidden" && s.display !== "none"; };
  const labelOf = (el) => {
    const parts = [el.name, el.id, el.placeholder, el.getAttribute("autocomplete"), el.getAttribute("aria-label")];
    if (el.id) { const l = document.querySelector('label[for="' + CSS.escape(el.id) + '"]'); if (l) parts.push(l.textContent); }
    const wrap = el.closest("label"); if (wrap) parts.push(wrap.textContent);
    return parts.filter(Boolean).join(" ").toLowerCase();
  };
  const captcha = Boolean(document.querySelector('iframe[src*="recaptcha"], iframe[src*="hcaptcha"], iframe[src*="challenges.cloudflare.com"], .g-recaptcha, .h-captcha, .cf-turnstile, [data-sitekey]'));
  const inputs = Array.from(document.querySelectorAll("input, select, textarea")).filter(visible);
  const passwords = inputs.filter((el) => el.type === "password");
  const emails = inputs.filter((el) => el.type === "email" || /e-?mail/.test(labelOf(el)));
  const anchor = passwords[0] || emails[0];
  if (!anchor) {
    const social = Array.from(document.querySelectorAll("button, a")).some((el) => /continue with|sign (in|up) with|google|github|apple/i.test(el.textContent || ""));
    return { found: false, captcha, social, password: false, fields: [] };
  }
  // o formulário: o <form> do campo ou, em apps sem <form>, o menor bloco acima dele que tem um botão
  let scope = anchor.closest("form");
  if (!scope) { scope = anchor.parentElement; for (let i = 0; i < 6 && scope && !scope.querySelector("button, input[type=submit]"); i++) scope = scope.parentElement; }
  scope = scope || document.body;
  const fields = [];
  let pw = 0;
  for (const el of Array.from(scope.querySelectorAll("input, select, textarea")).filter(visible)) {
    const label = labelOf(el);
    const type = (el.type || "").toLowerCase();
    let kind = null;
    if (["hidden", "submit", "button", "image", "file", "reset"].includes(type)) continue;
    if (type === "password") kind = pw++ === 0 ? "password" : "confirm";
    else if (type === "email" || /e-?mail/.test(label)) kind = "email";
    else if (type === "checkbox") kind = el.required || /terms|agree|privacy|policy|accept|termos|aceito/.test(label) ? "checkbox" : null;
    else if (type === "radio") kind = null;
    else if (el.tagName === "SELECT") kind = el.required ? "select" : null;
    else if (type === "tel" || /phone|mobile|telefone|celular/.test(label)) kind = el.required ? "phone" : null;
    else if (/first.?name|given|nome$|^nome/.test(label)) kind = "first";
    else if (/last.?name|family|surname|sobrenome/.test(label)) kind = "last";
    else if (/user.?name|handle/.test(label)) kind = "username";
    else if (/name|nome/.test(label)) kind = "name";
    else if (/company|organi[sz]ation|empresa/.test(label)) kind = el.required ? "company" : null;
    else if (type === "url" || /website|site/.test(label)) kind = el.required ? "url" : null;
    else if (el.required) kind = "text";
    if (kind) { el.setAttribute("data-pu-field", kind + "-" + fields.length); fields.push(kind); }
  }
  const buttons = Array.from(scope.querySelectorAll('button, input[type="submit"], [role="button"]')).filter(visible)
    .filter((el) => !/google|github|apple|microsoft|facebook|twitter|linkedin|log ?in|sign ?in|entrar/i.test((el.textContent || el.value || "")));
  const submit = buttons.find((el) => el.type === "submit") || buttons.find((el) => /sign ?up|create|register|get started|continue|join|submit|start|criar|cadastr|continuar/i.test(el.textContent || el.value || "")) || buttons[0];
  if (submit) submit.setAttribute("data-pu-submit", "1");
  return { found: Boolean(submit), captcha, social: false, password: passwords.length > 0, fields };
})()`;

/** A mensagem de erro que o app mostra na tela depois do envio. */
const READ_ERROR = `(() => {
  const visible = (el) => { const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0; };
  const els = Array.from(document.querySelectorAll('[role="alert"], [aria-live="assertive"], [aria-invalid="true"] ~ *, .error, .errors, [class*="error" i], [class*="danger" i], [class*="invalid" i], [class*="text-red" i], [data-error]')).filter(visible);
  const text = els.map((el) => (el.textContent || "").replace(/\\s+/g, " ").trim()).filter((t) => t.length > 3 && t.length < 300);
  return text[0] || null;
})()`;

const READ_TEXT = `((document.body && document.body.innerText) || "").slice(0, 4000)`;
/** O formulário de cadastro continua na tela (o mesmo, marcado, ou um novo, depois de a página recarregar). */
const FORM_STILL_THERE = `Boolean(document.querySelector('[data-pu-submit]') || Array.from(document.querySelectorAll('input[type="password"]')).some((el) => el.getBoundingClientRect().width > 0))`;

interface Marked {
  found: boolean;
  captcha: boolean;
  social: boolean;
  password: boolean;
  fields: string[];
}

function testIdentity() {
  const id = randomBytes(4).toString("hex");
  return {
    email: `signup-test-${id}@getpublishub.com`,
    // atende às regras comuns: 12+ caracteres, maiúscula, minúscula, número e símbolo
    password: `Pu!${randomBytes(6).toString("base64url").replace(/[^A-Za-z0-9]/g, "x")}9a`,
    first: "Publishub",
    last: "Test",
    username: `pu_test_${id}`,
  };
}

function valueFor(kind: string, who: ReturnType<typeof testIdentity>): string | null {
  switch (kind) {
    case "email":
      return who.email;
    case "password":
    case "confirm":
      return who.password;
    case "first":
      return who.first;
    case "last":
      return who.last;
    case "name":
      return `${who.first} ${who.last}`;
    case "username":
      return who.username;
    case "phone":
      return "+15555550100";
    case "company":
      return "Publishub Test";
    case "url":
      return "https://example.com";
    case "text":
      return "Publishub test";
    default:
      return null;
  }
}

async function markForm(page: Page): Promise<Marked> {
  return (await withTimeout(page.evaluate(MARK_FORM), 5000, "find form")) as Marked;
}

/** Os links de cadastro da página, os mais prováveis primeiro. */
async function signupLinks(page: Page, origin: string): Promise<string[]> {
  const links = (await page.evaluate(`Array.from(document.querySelectorAll("a[href]")).map((a) => ({ href: a.href, text: (a.textContent || "").trim().slice(0, 60) }))`)) as { href: string; text: string }[];
  const found = new Set<string>();
  for (const link of links) {
    try {
      const url = new URL(link.href);
      if (url.origin !== origin) continue;
      if (SIGNUP_LINK.test(`${url.pathname} ${link.text}`)) found.add(`${url.origin}${url.pathname}${url.search}`);
    } catch {
      // link inválido
    }
  }
  return [...found].slice(0, 3);
}

/** Roda o teste. Lança erro só se o navegador nem abrir; o resto vira o resultado. */
export async function runSignupTest(target: URL, { deadlineMs, signupUrl }: { deadlineMs: number; signupUrl?: URL }): Promise<SignupResult> {
  const started = Date.now();
  const remaining = () => started + deadlineMs - Date.now();
  const who = testIdentity();
  const steps: SignupStep[] = [];
  const result = (verdict: SignupVerdict, summary: string, extra: Partial<SignupResult> = {}): SignupResult => ({
    verdict,
    summary,
    steps,
    signupUrl: null,
    finalUrl: null,
    testEmail: who.email,
    visibleError: null,
    failedRequests: [],
    jsErrors: [],
    screenshots: {},
    durationMs: Date.now() - started,
    ...extra,
  });

  const origin = target.origin;
  const browser = await launchBrowser();
  let tab: Tab | null = null;
  try {
    tab = await preparePage(browser, origin);
    const { page } = tab;

    // 1. encontrar o formulário: na página indicada, na colada ou num link de cadastro dela
    const candidates = signupUrl ? [signupUrl.href] : [target.href];
    let marked: Marked | null = null;
    let formUrl: string | null = null;
    for (let i = 0; i < candidates.length && i < 4; i++) {
      if (remaining() < 20000) break;
      try {
        await open(tab, candidates[i], Math.min(15000, remaining() - 15000));
      } catch (error) {
        steps.push({ label: `Open ${shortUrl(candidates[i])}`, ok: false, detail: error instanceof Error ? clip(error.message) : "didn't load" });
        continue;
      }
      marked = await markForm(page).catch(() => null);
      if (marked?.found && marked.fields.includes("email")) {
        formUrl = page.url();
        break;
      }
      if (marked?.captcha) break;
      // a origem de onde a página foi parar (getpublishub.com → www.getpublishub.com), não a da URL colada
      if (i === 0 && !signupUrl) for (const link of await signupLinks(page, new URL(page.url()).origin).catch(() => [])) if (!candidates.includes(link)) candidates.push(link);
    }

    if (marked?.captcha) {
      steps.push({ label: "Find the sign-up form", ok: false, detail: "A CAPTCHA protects it." });
      return result("blocked", "The sign-up form is protected by a CAPTCHA, so an automated test can't submit it. That's expected: add a test bypass (for example, Turnstile's test keys on a preview URL) and run it there.", { signupUrl: page.url(), screenshots: { form: await screenshot(page) } });
    }
    if (!formUrl || !marked) {
      const social = marked?.social;
      steps.push({ label: "Find the sign-up form", ok: false, detail: social ? "Only social sign-in buttons." : "No form with an email field." });
      return result(
        "not_found",
        social
          ? "This app only offers sign-up with Google, GitHub or similar. The test only covers email sign-up."
          : "We couldn't find a sign-up form with an email field. Paste the exact sign-up page URL and try again.",
        { screenshots: { form: await screenshot(page) } },
      );
    }
    steps.push({ label: "Find the sign-up form", ok: true, detail: shortUrl(formUrl) });

    // 2. preencher
    const filled: string[] = [];
    for (const [index, kind] of marked.fields.entries()) {
      const selector = `[data-pu-field="${kind}-${index}"]`;
      try {
        if (kind === "checkbox") {
          const checked = await page.$eval(selector, (el) => (el as HTMLInputElement).checked);
          if (!checked) await page.click(selector);
        } else if (kind === "select") {
          await page.$eval(selector, (el) => {
            const select = el as HTMLSelectElement;
            const option = Array.from(select.options).find((o, i) => i > 0 && !o.disabled && o.value);
            if (option) {
              select.value = option.value;
              select.dispatchEvent(new Event("change", { bubbles: true }));
            }
          });
        } else {
          const value = valueFor(kind, who);
          if (value === null) continue;
          await page.click(selector, { count: 3 }).catch(() => undefined);
          await page.type(selector, value, { delay: 15 });
        }
        filled.push(kind);
      } catch {
        // um campo que não aceitou: segue, o envio mostra se faltou algo
      }
    }
    steps.push({ label: "Fill in a new test account", ok: filled.includes("email"), detail: `${filled.length} field${filled.length === 1 ? "" : "s"}: ${[...new Set(filled)].join(", ")}` });
    const formShot = await screenshot(page);

    // 3. enviar e observar
    const jsBefore = tab.log.jsErrors.length;
    const failedAfter: string[] = [];
    const onResponse = (response: HTTPResponse) => {
      const request = response.request();
      const status = response.status();
      const type = request.resourceType();
      const isApi = type === "xhr" || type === "fetch" || type === "document";
      if ((status >= 500 || (status >= 400 && request.method() !== "GET")) && isApi && failedAfter.length < 8) failedAfter.push(`${request.method()} ${status} · ${shortUrl(response.url())}`);
    };
    page.on("response", onResponse);
    const urlBefore = page.url();
    try {
      const navigation = page.waitForNavigation({ timeout: SUBMIT_WAIT_MS }).catch(() => null);
      await page.click("[data-pu-submit]");
      await Promise.race([navigation, new Promise((resolve) => setTimeout(resolve, 2500))]);
      await page.waitForNetworkIdle({ idleTime: 800, timeout: Math.min(SUBMIT_WAIT_MS, Math.max(2000, remaining() - 6000)) }).catch(() => undefined);
    } catch (error) {
      page.off("response", onResponse);
      steps.push({ label: "Submit the form", ok: false, detail: error instanceof Error ? clip(error.message) : "couldn't click" });
      return result("unclear", "We filled in the form but couldn't click its submit button.", { signupUrl: formUrl, screenshots: { form: formShot } });
    }
    page.off("response", onResponse);
    steps.push({ label: "Submit the form", ok: true });

    const finalUrl = page.url();
    const text = ((await withTimeout(page.evaluate(READ_TEXT), 3000, "read page").catch(() => "")) as string) || "";
    const visibleError = (await withTimeout(page.evaluate(READ_ERROR), 3000, "read error").catch(() => null)) as string | null;
    // a mesma página de cadastro (mesmo com ?query, de um envio sem JavaScript) não é "seguiu em frente"
    const samePage = new URL(finalUrl).pathname === new URL(urlBefore).pathname;
    const formGone = !(await page.evaluate(FORM_STILL_THERE).catch(() => true));
    const jsErrors = crashes({ ...tab.log, jsErrors: tab.log.jsErrors.slice(jsBefore) }).slice(0, 5);
    const afterShot = await screenshot(page);
    const moved = !samePage && !SIGNUP_LINK.test(new URL(finalUrl).pathname);
    const successText = SUCCESS_TEXT.test(text);
    const extra = { signupUrl: formUrl, finalUrl, visibleError, failedRequests: failedAfter, jsErrors, screenshots: { form: formShot, after: afterShot } };

    if (failedAfter.length || jsErrors.length || (visibleError && !successText && !moved)) {
      steps.push({ label: "Account created", ok: false, detail: visibleError ?? failedAfter[0] ?? jsErrors[0] });
      const why = failedAfter.length ? `a request failed (${failedAfter[0]})` : jsErrors.length ? `the page crashed (${jsErrors[0]})` : `the app showed an error: "${visibleError}"`;
      return result("fail", `Sign-up is broken: after submitting, ${why}.`, extra);
    }
    if (moved || successText || formGone) {
      const detail = moved ? `Went to ${shortUrl(finalUrl)}` : successText ? "Confirmation shown on screen" : "Form was replaced";
      steps.push({ label: "Account created", ok: true, detail });
      return result("pass", `Sign-up works: a new account was submitted and the app moved on (${detail.toLowerCase()}).`, extra);
    }
    steps.push({ label: "Account created", ok: false, detail: "No error, but nothing changed on screen" });
    return result("unclear", "We submitted the form, but couldn't tell whether the account was created: no error, no redirect, no confirmation. Look at the screenshot after submitting.", extra);
  } finally {
    await browser.close().catch(() => undefined);
  }
}
