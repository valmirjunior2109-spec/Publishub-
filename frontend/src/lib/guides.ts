/**
 * Os guias (getpublishub.com/guides/<slug>): respostas completas às perguntas que quem constrói com IA faz
 * ao Google e ao ChatGPT. Cada um começa pela resposta direta (é o trecho que os assistentes citam), segue
 * com passos concretos e termina no teste grátis e no plano pago (Founding Customers). Só fatos gerais e verificáveis:
 * nada de estatística inventada, nada de promessa do produto que ainda não existe.
 */

export interface GuideStep {
  title: string;
  text: string;
  /** Um trecho de código ou comando, mostrado em bloco. */
  code?: string;
}

export interface GuideSection {
  heading: string;
  paragraphs?: string[];
  steps?: GuideStep[];
}

export interface Guide {
  slug: string;
  /** A pergunta, como a pessoa escreve. Vira o <h1> e o título da página. */
  title: string;
  description: string;
  /** A resposta curta, em 2 a 4 frases: o primeiro bloco da página. */
  answer: string;
  sections: GuideSection[];
  faq: { q: string; a: string }[];
  /** Para o formulário do teste grátis e os eventos do funil. */
  source: string;
  updated: string;
}

export const GUIDES: Guide[] = [
  {
    slug: "ai-says-it-works-but-app-is-broken",
    title: "My AI says the code works, but my app is broken. What should I check?",
    description:
      "Your coding agent said \"done\" and the app is broken anyway. Where AI-written changes usually break, and a 10-minute check to find the problem before your users do.",
    answer:
      "An AI coding agent judges its own work from the code it wrote, not from the running app, so \"done\" means the change compiles, not that users can still sign up or pay. Open the app the way a user does: load the main pages with the browser console open, submit each important form and reload to see if the data is really there, and check the pages the agent didn't mention, because that's where unexpected changes break things.",
    sections: [
      {
        heading: "Why it happens",
        paragraphs: [
          "Agents like Claude Code, Cursor, Codex, Lovable and Bolt check their work with what they can see: the code compiles, the types match, maybe a few tests pass. None of that proves a person can click through the app.",
          "Three patterns cause most of the surprises: the agent changes a file you didn't ask it to touch, it changes one side of a contract (a field name, an API route) without the other, or it writes a test that checks its own implementation instead of the behavior you wanted.",
        ],
      },
      {
        heading: "A 10-minute check after every AI change",
        steps: [
          { title: "Open the browser console first", text: "Load your home page and main screens with DevTools open (F12). Red errors in the Console tab usually mean a feature stopped working, even when the page looks fine." },
          { title: "Watch the Network tab", text: "Requests in red (4xx or 5xx) are calls to your API or database that failed. Click one to see the response: it often names the exact problem." },
          { title: "Submit every important form, then reload", text: "Sign up, log in, save something. Then reload the page. A success message doesn't prove the data was saved; seeing it after a reload does." },
          { title: "Check the pages the agent didn't mention", text: "Look at the diff and list every file it changed. Open the pages that use those files, not just the one you asked about." },
          { title: "Try it on a phone-sized screen", text: "In DevTools, switch to a mobile viewport. Layouts that scroll sideways or buttons pushed off screen are common after UI changes." },
          { title: "Test the deployed version, not only localhost", text: "Missing environment variables and API keys only show up in production. Open the real URL after each deploy." },
        ],
      },
      {
        heading: "Make it automatic",
        paragraphs: [
          "Doing this by hand after every prompt eats the time the AI saved. Two free tools run the same kind of check for you: Publishub's free app check opens your deployed app in a real browser and lists crashes, failed requests and broken pages; stillworks, its open-source counterpart, lets Claude Code or Cursor run the check themselves after a change.",
        ],
      },
    ],
    faq: [
      {
        q: "Can't I just ask the AI to test its own code?",
        a: "It helps, but the same system that wrote the change is grading it. Agents sometimes report tests they didn't run, or edit a failing test until it passes. An independent check of the running app is more reliable.",
      },
      {
        q: "Do unit tests catch this?",
        a: "Usually not. Unit tests check functions in isolation. The common breakages after an AI change, like a form that no longer submits or a page that 404s, only show up when you use the real app in a browser.",
      },
    ],
    source: "guide_ai_says_works",
    updated: "2026-11-25",
  },
  {
    slug: "supabase-form-says-saved-but-nothing-saved",
    title: "Supabase form says \"Saved!\" but nothing is saved: how to fix it",
    description:
      "Your app shows a success message after a Supabase insert, but the row never appears. The usual causes (row-level security, an ignored error, a wrong column) and how to fix each one.",
    answer:
      "supabase-js doesn't throw when an insert fails: it returns an error object, and if the code ignores it, the app shows \"Saved!\" anyway. The most common cause is row-level security (RLS): the table has RLS enabled but no policy that allows this user to insert, so Postgres rejects the row with \"new row violates row-level security policy\". Check the error, add an insert policy, and read the data back to confirm.",
    sections: [
      {
        heading: "Step 1: stop ignoring the error",
        steps: [
          {
            title: "Look at what the insert returns",
            text: "Every Supabase call returns { data, error }. Show the error instead of the success message when it's set. AI-generated code often skips this check.",
            code: `const { error } = await supabase.from("notes").insert({ title, user_id: user.id });
if (error) {
  console.error(error);
  showError("Couldn't save. Please try again.");
  return;
}
showSuccess("Saved!");`,
          },
          { title: "Read the message", text: "Open the browser console and the Network tab, save again and look at the failed request. The error message tells you which of the causes below you have." },
        ],
      },
      {
        heading: "Step 2: fix the cause",
        steps: [
          {
            title: "\"new row violates row-level security policy\" (RLS)",
            text: "RLS is on and no policy allows the insert. Add one that lets logged-in users insert rows they own, in the Supabase SQL editor:",
            code: `create policy "Users can insert their own notes"
on public.notes for insert
to authenticated
with check (auth.uid() = user_id);`,
          },
          {
            title: "The insert works but data comes back empty",
            text: "If the code calls .insert(...).select() and there's no select policy, the row is saved but can't be read back. Add a matching policy for select (using (auth.uid() = user_id)).",
          },
          { title: "\"Could not find the column\"", text: "The code sends a field name the table doesn't have, often after the AI renamed something on one side only. Make the names match the table in Supabase's Table Editor." },
          { title: "The user isn't logged in", text: "With RLS, a request without a session runs as the anon role and fails policies meant for authenticated users. Check that the session exists before saving." },
        ],
      },
      {
        heading: "Step 3: prove it saved",
        paragraphs: [
          "After the fix, save something, reload the page and confirm it's still there, or check the table in Supabase. Then test with a second account: it should not see the first account's rows. That last check catches the opposite mistake, a policy so open that everyone can read everything.",
          "To catch this automatically after every change, run a journey that saves something and reads it back. stillworks, a free open-source tool, has a ready-made \"read the data back\" recipe for exactly this case.",
        ],
      },
    ],
    faq: [
      {
        q: "Should I just disable RLS to make it work?",
        a: "No. Without RLS, anyone with your public anon key can read and change every row in that table. Keep RLS on and add policies that allow exactly what each user needs.",
      },
      {
        q: "Why does it work in the Supabase dashboard but not in my app?",
        a: "The dashboard's SQL editor runs with full privileges and skips RLS. Your app runs as the logged-in user (or anon), so the policies apply.",
      },
    ],
    source: "guide_supabase_saved",
    updated: "2026-11-25",
  },
  {
    slug: "test-lovable-app-before-launch",
    title: "How to test a Lovable app before launch",
    description:
      "A practical pre-launch checklist for apps built with Lovable (or Bolt): logins, data access, forms, broken pages, phones and the deployed version, plus how to check it automatically.",
    answer:
      "Before launching a Lovable app, test it the way a stranger would use it: logged out, on a phone, on the published URL. The checks that matter most are that private pages need a login, that one account can't see another's data, that forms really save, and that no page shows an error or a \"not found\" screen.",
    sections: [
      {
        heading: "The pre-launch checklist",
        steps: [
          { title: "Log out and open every private page", text: "Paste the URLs of your dashboard and settings pages into a private window. If you can see data without logging in, so can anyone." },
          { title: "Create two accounts", text: "Sign up twice. While logged in as the second account, try to see the first account's data. If you can, your Supabase row-level security policies are missing or too open." },
          { title: "Submit every form and reload", text: "A success toast isn't proof. Reload the page and confirm the data is there. If it isn't, see the guide on Supabase saves below." },
          { title: "Open every page from the menu", text: "Lovable apps are single-page apps: a broken route shows the app's own \"not found\" screen while the server still answers 200, so only opening the page reveals it." },
          { title: "Check the console for red errors", text: "Open DevTools on your main pages. Uncaught errors often mean a button or a whole screen silently stopped working." },
          { title: "Use a real phone", text: "Check that nothing scrolls sideways, buttons are reachable and forms are usable with the phone keyboard open." },
          { title: "Test the published URL", text: "Run the checklist on the published app, not just the editor preview. If you deploy elsewhere (Vercel, Netlify), check that refreshing a deep page doesn't 404." },
        ],
      },
      {
        heading: "After launch: every change is a new risk",
        paragraphs: [
          "Each prompt can touch files beyond the one you asked about, so a page that worked yesterday can break today. Re-run the important checks after every change, or automate them.",
          "Publishub's free checker opens your published Lovable app in a real browser and lists crashes, failed requests and broken pages in about a minute. If your Lovable project syncs to GitHub, the open-source stillworks GitHub Action can check every change automatically.",
        ],
      },
    ],
    faq: [
      {
        q: "Does Lovable test my app for me?",
        a: "Lovable can flag some security issues before you publish, but it doesn't click through your app as a user after each change. Testing the running app is still up to you.",
      },
      { q: "Does this work for Bolt and v0 apps too?", a: "Yes. The same checklist applies to any app built with an AI builder; only where you check the database rules and environment variables changes." },
    ],
    source: "guide_lovable_launch",
    updated: "2026-11-25",
  },
  {
    slug: "catch-regressions-cursor-claude-code",
    title: "How to catch what Cursor or Claude Code broke after a change",
    description:
      "Coding agents sometimes break a feature they weren't asked to touch. How to spot those regressions in the diff, protect yourself with checkpoints, and make the agent check the running app itself.",
    answer:
      "To catch regressions from Cursor or Claude Code, commit before every prompt, read the full diff (not the agent's summary), and run your key user flows in a real browser after each change. Better yet, give the agent a tool that opens the app and reports failures, so it checks its own work before saying \"done\".",
    sections: [
      {
        heading: "Before the prompt: make it easy to undo",
        steps: [
          { title: "Commit before every prompt", text: "A clean git state is your checkpoint. If the change breaks something, you can see exactly what changed and roll back.", code: `git add -A && git commit -m "checkpoint before AI change"` },
          { title: "Keep tasks small", text: "One feature or fix per prompt. Big multi-file requests make unrelated edits more likely and harder to review." },
        ],
      },
      {
        heading: "After the change: review what actually happened",
        steps: [
          { title: "Read the diff, not the summary", text: "The summary describes what the agent meant to do. The diff shows what it did. Look especially for files you didn't ask about.", code: "git diff --stat\ngit diff" },
          { title: "Watch for changed tests", text: "If the agent edited an existing test to make it pass, stop and check why. The old test may have been right." },
          { title: "Check both sides of every contract", text: "If an API field, route or prop was renamed, confirm every caller was updated too. TypeScript doesn't catch everything, especially across the client and server." },
        ],
      },
      {
        heading: "Make the agent check the running app",
        paragraphs: [
          "The most reliable fix is to test what users see. stillworks is a free, open-source MCP server: after a change, the agent opens your app in a real browser, gets a report of broken pages, JavaScript errors and failed requests, and fixes them before reporting back.",
        ],
        steps: [
          { title: "Claude Code", text: "Add it as an MCP server once:", code: "claude mcp add stillworks -- npx -y stillworks mcp" },
          { title: "Cursor", text: "Add it to .cursor/mcp.json:", code: `{ "mcpServers": { "stillworks": { "command": "npx", "args": ["-y", "stillworks", "mcp"] } } }` },
        ],
      },
    ],
    faq: [
      { q: "Is reviewing the diff enough?", a: "It catches a lot, but some breakages only appear at runtime: a request that now returns 500, a component that crashes with real data. Running the app is the only way to see those." },
      { q: "Does this work with Codex, Windsurf or VS Code?", a: "Yes. Any MCP client can run stillworks with the command npx -y stillworks mcp." },
    ],
    source: "guide_regressions",
    updated: "2026-11-25",
  },
  {
    slug: "how-to-test-a-vibe-coded-app",
    title: "How to test a vibe-coded app without writing tests",
    description:
      "You built an app by prompting an AI and you don't have tests. A simple routine to know it still works after each change, from a 5-minute manual pass to free automatic checks.",
    answer:
      "You don't need a test suite to know a vibe-coded app works. Pick the 3 to 5 flows that would hurt most if they broke (usually signup, login, the main action and payment), run them by hand after every change in the deployed app, and add a free automatic check that opens the app in a real browser so the boring part runs itself.",
    sections: [
      {
        heading: "Step 1: choose the flows that matter",
        paragraphs: [
          "Write down the few things a user must be able to do. For most apps: sign up, log in, do the main thing the app is for (create a project, book a slot, send a message) and pay. If any of these break, you lose users. Everything else can wait.",
        ],
      },
      {
        heading: "Step 2: a 5-minute routine after each change",
        steps: [
          { title: "Run each flow once, in the deployed app", text: "Use the real URL, in a private window, as a new user. Note any step that fails or looks wrong." },
          { title: "Keep the console open", text: "Red errors in DevTools point to problems before users report them." },
          { title: "Reload after saving", text: "Confirm the data is still there. Success messages can appear even when nothing was saved." },
          { title: "Glance at a phone-sized screen", text: "Many vibe-coded layouts break on mobile after small UI changes." },
        ],
      },
      {
        heading: "Step 3: automate the boring part",
        paragraphs: [
          "Publishub's free app check opens your public URL in a real browser, visits your key pages and reports JavaScript crashes, failed requests, broken links and mobile layout problems in about a minute, with no setup. If you build in Claude Code or Cursor, stillworks (free, open source) lets the agent run that check itself after every change, and can run your signup and login flows once you describe them.",
        ],
      },
    ],
    faq: [
      { q: "Do I need to learn Playwright or Cypress?", a: "Not to start. A manual routine plus a zero-setup check covers the most common breakages. If you later want your flows automated, tools like stillworks let the AI write the Playwright steps for you." },
      { q: "How often should I test?", a: "After every change you deploy. AI edits can affect pages you didn't touch, so yesterday's test doesn't cover today's version." },
    ],
    source: "guide_vibe_testing",
    updated: "2026-11-25",
  },
  {
    slug: "works-on-localhost-not-in-production",
    title: "My app works on localhost but breaks after deploying to Vercel or Netlify. Why?",
    description:
      "Your app runs fine on your computer and breaks once it's deployed. The usual causes, from missing environment variables to case-sensitive imports, and how to find yours in a few minutes.",
    answer:
      "When an app works locally and breaks after deploy, the code is usually fine and the environment is different. The most common causes are environment variables that exist in your .env file but were never added to the hosting provider, URLs that still point to http://localhost, imports whose letter case doesn't match the file name (Linux build servers are case-sensitive), and auth or CORS settings that only allow your local address. Open the deployed app with the browser console and Network tab open: the first red error usually names the cause.",
    sections: [
      {
        heading: "Why production is different",
        paragraphs: [
          "Your laptop and your hosting provider run the same code in different conditions: different environment variables, a different operating system, a different domain and a production build instead of a dev server. AI coding agents test against your local setup, so they rarely notice these differences.",
        ],
      },
      {
        heading: "The usual causes, in order of how often they bite",
        steps: [
          {
            title: "Environment variables that only exist locally",
            text: "Values in .env or .env.local are not uploaded when you deploy. Add each one in your provider's settings (on Vercel: Project Settings, Environment Variables), then redeploy: variables exposed to the browser, like NEXT_PUBLIC_ or VITE_ ones, are baked in at build time, so changing them without a new build does nothing.",
          },
          {
            title: "URLs that still point to localhost",
            text: "A fetch to http://localhost:3000 works on your machine and nowhere else. Search the code for localhost and 127.0.0.1, and read API addresses from an environment variable instead.",
            code: "grep -rn \"localhost\\|127.0.0.1\" src",
          },
          {
            title: "Imports with the wrong letter case",
            text: "macOS and Windows treat Button.tsx and button.tsx as the same file; the Linux servers that build your app don't. The build fails with \"module not found\" even though the file exists. Make every import match the file name exactly.",
          },
          {
            title: "Auth redirect URLs and CORS that only allow localhost",
            text: "Login providers and APIs keep a list of allowed addresses. In Supabase, add your production domain under Authentication, URL Configuration; for Google or GitHub login, add the production callback URL in their console; for your own API, allow the production origin in its CORS settings.",
          },
          {
            title: "Deep links that 404 on refresh",
            text: "Single-page apps (Vite, Create React App, Lovable exports) handle routes in the browser. Opening /dashboard directly asks the server for a file that doesn't exist. Add a rewrite to index.html: a rewrites rule in vercel.json, or a _redirects file with /* /index.html 200 on Netlify.",
          },
          {
            title: "Calling an http API from an https page",
            text: "Browsers block requests from a secure page to an insecure address (mixed content). The request never leaves the browser, and the console says so. Use https for every API the page calls.",
          },
        ],
      },
      {
        heading: "Find yours in five minutes",
        paragraphs: [
          "Open the deployed URL in a private window with DevTools open. Check the Console for red errors and the Network tab for requests in red, then click the first failing request and read its response. If the build itself fails, the first error in the provider's build log is the one to fix; later errors are often consequences of it.",
          "Publishub's free app check does this pass for you: it opens your deployed app in a real browser on desktop and phone, visits key pages and lists crashes, failed requests and broken pages, with the evidence to paste into your coding agent.",
        ],
      },
    ],
    faq: [
      {
        q: "I added the environment variable on Vercel and it still doesn't work. Why?",
        a: "Most likely the app wasn't rebuilt. Variables used in the browser are inlined during the build, so redeploy after adding or changing them. Also check that the variable is enabled for the right environment (Production, Preview or both) and that the name matches exactly, prefix included.",
      },
      {
        q: "Why does the build pass locally but fail on the server?",
        a: "Production builds are stricter than the dev server: type errors and lint errors can fail them, and the Linux file system is case-sensitive. Run the same build command locally (for example npm run build) to see the same errors before you deploy.",
      },
    ],
    source: "guide_localhost_prod",
    updated: "2026-12-06",
  },
  {
    slug: "blank-white-screen-after-deploy",
    title: "Blank white screen after deploy: how to fix it (React, Vite, Next.js)",
    description:
      "Your app shows a blank white page after deploying. Why it happens, how to find the error in under a minute, and the fixes for the most common causes in React, Vite and Next.js apps.",
    answer:
      "A blank white screen almost always means JavaScript crashed before anything could render. Open the browser console (F12) on the blank page: the red error tells you why. The most common causes are a missing environment variable (for example \"supabaseUrl is required\"), JavaScript or CSS files that fail to load because of a wrong base path, a render error that unmounts the whole React app, and stale files after a new deploy (\"Failed to fetch dynamically imported module\").",
    sections: [
      {
        heading: "Why the page is empty instead of showing an error",
        paragraphs: [
          "Apps built with React, Vite and similar tools start as an almost empty HTML page; JavaScript builds everything you see. If that JavaScript throws an error early, or never loads, nothing gets drawn. React also removes the whole interface when a component throws during rendering and nothing catches it, so one broken component can blank the entire app.",
          "In Next.js the same crash shows as \"Application error: a client-side exception has occurred\" instead of a blank page; the fix is the same: read the console.",
        ],
      },
      {
        heading: "Match the console error to the fix",
        steps: [
          {
            title: "\"supabaseUrl is required\", \"Missing API key\" or undefined values",
            text: "An environment variable exists locally but not in production. Add it in your hosting provider's settings and redeploy, since browser variables are inlined at build time.",
          },
          {
            title: "404 errors for .js or .css files in the Network tab",
            text: "The page loads but its scripts don't. Usually the app is served from a sub-path (like GitHub Pages' /repo-name/) while it was built for the root. In Vite, set base in vite.config to that path; or deploy to the root of the domain.",
          },
          {
            title: "\"Failed to fetch dynamically imported module\" or \"ChunkLoadError\"",
            text: "The browser still has the previous version's page, which asks for files the new deploy removed. A hard reload fixes it for one user; for everyone, catch the error and reload the page once, or keep old assets available for a while after deploying.",
          },
          {
            title: "\"Cannot read properties of undefined\" during render",
            text: "A component received data in a shape it didn't expect, often after an AI change renamed a field on the API side only. Fix the data mismatch, and add an error boundary so one broken component shows a message instead of blanking the app.",
          },
          {
            title: "No error at all, but the page is blank",
            text: "Check that the root element exists (the id in index.html matches the one in main.tsx), that a redirect isn't looping, and that a CSS rule isn't hiding everything. Then look at the Network tab for a failed request the page waits on.",
          },
        ],
      },
      {
        heading: "Catch it before your users do",
        paragraphs: [
          "Blank screens are easy to miss because the deploy itself succeeds. Open the production URL after every deploy, on desktop and phone, with the console open. Publishub's free app check does exactly that in a real browser and reports JavaScript crashes and failed requests with the error text, so you see the blank page before a user tells you about it.",
        ],
      },
    ],
    faq: [
      {
        q: "It works when I refresh, but is blank for some users. Why?",
        a: "That pattern points to stale cached files after a deploy: users who still have the old page open request files that no longer exist. Handle chunk load errors by reloading once, and avoid long cache times on index.html.",
      },
      {
        q: "How do I see the error on a phone?",
        a: "Connect the phone to a computer and use remote debugging (Chrome for Android or Safari's Web Inspector for iPhone), or reproduce it in desktop DevTools with a phone-sized viewport. A tool that opens the page in a real browser and records errors also works without a cable.",
      },
    ],
    source: "guide_blank_screen",
    updated: "2026-12-06",
  },
  {
    slug: "how-to-test-an-ai-built-app-tools-compared",
    title: "How to test an app built with AI: the options compared",
    description:
      "Manual checks, asking the agent, Playwright and Cypress, uptime monitors, error tracking and real-browser checks: what each one catches in an AI-built app, what it costs in setup, and how to combine them.",
    answer:
      "There is no single tool that catches everything in an AI-built app, so combine a few by what they see. A short manual pass covers your critical flows; end-to-end frameworks like Playwright or Cypress automate those flows if you can maintain test code; uptime monitors only tell you the site responds; error trackers like Sentry show errors after real users hit them; and a real-browser check of your public pages, like Publishub's free check, catches crashes, failed requests and broken pages with no setup. Most solo builders start with the manual pass plus a zero-setup check, and add automated flows when the app makes money.",
    sections: [
      {
        heading: "What each option catches",
        steps: [
          {
            title: "A manual pass after each change",
            text: "You run your 3 to 5 critical flows (sign up, log in, the main action, pay) in the deployed app. Catches almost everything a user would see. Costs a few minutes every time, and gets skipped when you're in a hurry.",
          },
          {
            title: "Asking the coding agent to test its work",
            text: "Free and fast, and useful for obvious mistakes. But the same system that wrote the change is grading it, and agents sometimes report tests they didn't run. Treat it as a first filter, not proof.",
          },
          {
            title: "End-to-end tests: Playwright or Cypress",
            text: "Scripts that drive a real browser through your flows. The most thorough automated option, including logged-in flows. Requires writing and maintaining test code, and tests break when the UI changes, which happens often with AI edits.",
          },
          {
            title: "Uptime monitors",
            text: "Services like UptimeRobot or Better Stack request your URL every few minutes and alert you when it stops answering. Great for outages; they don't run your JavaScript, so a page that answers 200 but shows a blank screen passes.",
          },
          {
            title: "Error tracking: Sentry and similar",
            text: "A script in your app reports errors from real users' browsers, with stack traces. Essential once you have traffic; by definition it tells you after a user hit the problem, and needs an SDK in your code.",
          },
          {
            title: "Real-browser checks of public pages: Publishub Check",
            text: "Paste a URL and Publishub opens the app in a real browser on desktop and phone, visits key pages and reports JavaScript crashes, failed requests, broken links and mobile layout problems in about a minute. Free, no setup, read-only. It doesn't log in or submit forms, so flows behind a login need one of the options above (or Publishub's manual verification while the automated version is in development).",
          },
        ],
      },
      {
        heading: "A setup that fits a solo builder",
        paragraphs: [
          "Before launch: a manual pass of your critical flows plus a real-browser check of every public page. After launch: add error tracking so you hear about crashes from real users, and a daily check or uptime monitor so outages and broken pages don't wait for a support email. When a flow brings in money, automate it with Playwright, or have your coding agent write the Playwright steps for you.",
        ],
      },
    ],
    faq: [
      {
        q: "What's the fastest way to test an app built with Lovable, Bolt or Cursor?",
        a: "Run your critical flows once by hand in the deployed app, then paste the public URL into a zero-setup real-browser check such as Publishub's free check. Together they take under ten minutes and need no code.",
      },
      {
        q: "Do I need Playwright if I already use Sentry?",
        a: "They answer different questions. Sentry tells you what broke for real users; Playwright tells you whether a flow works before users try it. Start with whichever problem costs you more today.",
      },
      {
        q: "Is Publishub a replacement for Playwright?",
        a: "Not today. Publishub Check covers public pages with no setup; Playwright covers any flow you script. Automated checks of logged-in flows are in development at Publishub.",
      },
    ],
    source: "guide_tools_compared",
    updated: "2026-12-06",
  },
  {
    slug: "supabase-signup-works-locally-fails-in-production",
    title: "Supabase sign-up works locally but fails in production: how to fix it",
    description:
      "New users can sign up on localhost, but in production the confirmation link opens localhost, the email never arrives, or the user lands logged out. The causes and the exact settings to change.",
    answer:
      "Supabase sends the confirmation link to your project's Site URL unless the code passes an allowed redirect, and a new project's Site URL is http://localhost:3000. So in production the link opens localhost, or it falls back to the wrong address. Set the Site URL to your real domain, add your production and preview URLs to Redirect URLs, pass emailRedirectTo when calling signUp, and use your own SMTP provider so confirmation emails actually reach new users.",
    sections: [
      {
        heading: "Find your symptom",
        steps: [
          { title: "The confirmation link opens localhost:3000", text: "The Site URL in Supabase is still the default. Every auth email falls back to it when no allowed redirect is given." },
          { title: "The link opens your production site, but the user isn't logged in", text: "The redirect worked, but the page it lands on doesn't finish the login. With the PKCE flow (the default in @supabase/ssr), the link carries a ?code= that a route has to exchange for a session." },
          { title: "The confirmation email never arrives", text: "Supabase's built-in email service is meant for development: it has a very low hourly limit, and on recent projects it only sends to members of your Supabase team. Real users get nothing." },
          { title: "Sign-up shows \"Email rate limit exceeded\"", text: "Same cause: the built-in email limit. It shows up as soon as a few people sign up in the same hour." },
          { title: "Login says \"Email not confirmed\"", text: "Email confirmation is on and the user never clicked the link, usually because of one of the problems above." },
        ],
      },
      {
        heading: "Fix the redirect",
        steps: [
          {
            title: "Set the Site URL to your real domain",
            text: "In the Supabase dashboard, open Authentication → URL Configuration and change Site URL from http://localhost:3000 to your production address, for example https://yourapp.com.",
          },
          {
            title: "Allow every address the link can return to",
            text: "In the same screen, add to Redirect URLs your production callback, your local one and, if you use Vercel or Netlify previews, a wildcard for them. Supabase ignores a redirect that isn't on this list and sends the user to the Site URL instead.",
            code: `https://yourapp.com/**
http://localhost:3000/**
https://*-yourteam.vercel.app/**`,
          },
          {
            title: "Pass the redirect in the code",
            text: "Tell signUp where the link should go, built from the current address so the same code works locally, in previews and in production. AI-generated code often leaves this out.",
            code: `const { error } = await supabase.auth.signUp({
  email,
  password,
  options: { emailRedirectTo: \`\${window.location.origin}/auth/callback\` },
});
if (error) showError(error.message);`,
          },
        ],
      },
      {
        heading: "Finish the login on the callback page",
        paragraphs: [
          "With the PKCE flow, the confirmation link arrives at your callback URL with a code. Exchange it for a session there, then send the user on. Without this step the email is confirmed but the user lands logged out. In a Next.js app with @supabase/ssr, a route handler like this does it (createClient is your project's server-side Supabase helper):",
        ],
        steps: [
          {
            title: "app/auth/callback/route.ts",
            text: "If you use the implicit flow (older supabase-js setups, many single-page apps), the session arrives in the URL hash instead, and supabase-js picks it up on its own when the page loads.",
            code: `import { NextResponse } from "next/server";
import { createClient } from "@/lib/supabase/server";

export async function GET(request: Request) {
  const url = new URL(request.url);
  const code = url.searchParams.get("code");
  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL("/dashboard", url.origin));
  }
  return NextResponse.redirect(new URL("/login?error=confirm", url.origin));
}`,
          },
        ],
      },
      {
        heading: "Make sure the email arrives",
        steps: [
          {
            title: "Use your own SMTP provider",
            text: "In Authentication → Emails → SMTP Settings, connect a provider such as Resend, Postmark, Amazon SES or SendGrid, sending from your own domain. This removes the built-in limits and keeps confirmation emails out of spam.",
          },
          {
            title: "Or turn confirmation off while you test",
            text: "For a private beta you can disable \"Confirm email\" in the Email provider settings, so users are logged in right after signing up. Turn it back on before a public launch.",
          },
        ],
      },
      {
        heading: "Confirm the fix in production",
        paragraphs: [
          "Sign up on the deployed site with an email address you have never used there, open the confirmation email on a different device, click the link and check that you land logged in on the right page. Then log out and log back in. Testing on localhost doesn't prove anything here, because every one of these problems only exists in production.",
          "To repeat this after every deploy without burning a new email each time, Publishub's free sign-up test (getpublishub.com/check/signup) signs up on your live site like a real user and tells you the exact field or request where it broke.",
        ],
      },
    ],
    faq: [
      {
        q: "Why does it work on localhost?",
        a: "Because the defaults point to localhost. The Site URL of a new Supabase project is http://localhost:3000, so on your machine the confirmation link happens to open the right place, and the built-in email service sends to your own address because you're on the project team.",
      },
      {
        q: "Do I have to change the Supabase settings for every preview deploy?",
        a: "No. Add one wildcard to Redirect URLs that matches your preview addresses, such as https://*-yourteam.vercel.app/**, and build emailRedirectTo from window.location.origin so each preview sends users back to itself.",
      },
      {
        q: "Does this apply to apps built with Lovable or Bolt?",
        a: "Yes. They use the same Supabase Auth, so the Site URL, Redirect URLs and SMTP settings are the same. The fix is in the Supabase dashboard; in the code, check that the sign-up call passes emailRedirectTo.",
      },
    ],
    source: "guide_supabase_signup_prod",
    updated: "2026-12-08",
  },
];

export function guideBySlug(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
