import type { Metadata } from "next";
import { LegalPage } from "@/components/LegalPage";
import { FOUNDING_CLOSES_LABEL, FOUNDING_TERMS, FOUNDING_TERMS_ANCHOR } from "@/lib/founding";
import { SITE_NAME, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = { title: "Terms of service", alternates: { canonical: "/terms" } };

export default function TermsPage() {
  return (
    <LegalPage title="Terms of service" updated="November 28, 2026">
      <p>By using {SITE_NAME} you agree to these terms.</p>
      <h2>The service</h2>
      <p>
        {SITE_NAME} is building a verification product for applications built with AI coding tools: it is planned to run real user journeys in a browser and report broken flows and regressions. That product is in development
        and not available yet. Today getpublishub.com offers Publishub Check (a free app check), Publishub Monitor (a daily check of public pages, in beta), an early-access waitlist and the Founding Customers plan described below.
      </p>
      <h2>Acceptable use</h2>
      <ul>
        <li>Don&apos;t submit false information or sign up other people without their permission.</li>
        <li>Don&apos;t try to bypass rate limits, disrupt the site or access systems you aren&apos;t authorized to use.</li>
        <li>Only run free app checks, and only turn on Publishub Monitor, for apps you own or have permission to test.</li>
        <li>Don&apos;t create fake sign-ups to move up the waitlist. We may remove referrals that look automated or fake.</li>
      </ul>
      <h2>Free app check</h2>
      <p>
        The free app check opens the public pages of the URL you enter in an automated browser and reports what it observes. It doesn&apos;t log in, submit forms or test pages behind a login, so it can&apos;t find every
        problem, and a clean report doesn&apos;t guarantee that your app works. Results are provided &ldquo;as is&rdquo;.
      </p>
      <h2>Publishub Monitor (beta)</h2>
      <p>
        Publishub Monitor repeats the free app check on the same public pages about once a day, after you confirm by email, and emails you when a new problem shows up compared with the previous run. It has the
        same limits as the free app check, it&apos;s free while in beta, and we may change or end the beta. Every email has a link to stop it, and you can stop it at any time.
      </p>
      <h2>Waitlist and referrals</h2>
      <p>
        Your position on the waitlist is based on when you joined, and moves up when people join through your referral link. Early-access invitations are sent in batches, generally in order of position, and we may
        also invite people to match the setups we&apos;re testing first.
      </p>
      <h2 id={FOUNDING_TERMS_ANCHOR}>Founding Customers (Publishub for AI-generated code)</h2>
      <p>
        {SITE_NAME}&apos;s automated verification product for AI-generated code is in development and not available yet. Until it launches, Founding Customers get manual checks done by the founder, under these terms:
      </p>
      <ul>
        <li>
          <strong>Free first check.</strong> You can ask for one free manual check of your app by sending its URL and the flows you care about. No card is needed. We aim to send the report within 48 hours, but it is best effort.
        </li>
        <li>
          <strong>The founding plan.</strong> If you subscribe, you are charged the founding price shown on our site and in checkout on the day you subscribe, and then monthly. Stripe, our payment processor, handles the payment.
        </li>
        <li>
          <strong>What the plan includes before launch.</strong> The founder checks up to 5 flows of your app by hand, about once a week and after deploys you tell us about, on production or a preview URL, and emails you when
          something breaks. These checks are best effort and read-only unless you give us a test account. They are not a guaranteed monitoring service. There are {FOUNDING_TERMS.spots} Founding Customer spots.
        </li>
        <li>
          <strong>No immediate access to the automated product.</strong> We haven&apos;t set a launch date. When the automated product launches, it is included in your founding plan at the same price.
        </li>
        <li>
          <strong>Cancel anytime.</strong> Cancel by emailing <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>; cancellation takes effect at the end of the current billing period. Your first payment is refundable on request
          within {FOUNDING_TERMS.refundDays} days of the charge. If we ever stop doing the manual checks before the automated product launches, we will tell you and cancel your subscription.
        </li>
        <li>
          <strong>Deadline.</strong> The founding plan is open to new subscribers until {FOUNDING_CLOSES_LABEL.en}, 2026, 11:59 PM Brasília time (UTC−3). After that, the free first check stays available, but
          no new founding subscriptions are accepted. Existing founding subscriptions are not affected.
        </li>
        <li>
          <strong>Founding price.</strong> The founding price stays the same for as long as your Founding Customers subscription stays active. If you cancel and come back later, current prices apply.
        </li>
        <li>
          <strong>Reservations made before December 2026.</strong> If you reserved a spot under the earlier model (card stored, $0 charged), nothing changes for you: you are charged nothing before launch, we email you at least{" "}
          {FOUNDING_TERMS.noticeDays} days before your first charge, and you can cancel before then at no cost.
        </li>
      </ul>
      <h2>Discontinued accessibility scanner and its $49 reservation</h2>
      <p>
        {SITE_NAME} previously offered an accessibility scanner for online stores and a one-time $49 &ldquo;Founding plan&rdquo; reservation for it. That product has been discontinued and the reservation is no longer sold.
        Reservations already purchased remain governed by the terms in effect when they were bought. Questions about an existing reservation: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        The service is provided &ldquo;as is&rdquo;. To the extent permitted by law, {SITE_NAME} is not liable for indirect or consequential damages, and our total liability is limited to the amount you paid us in the 12 months before the
        claim.
      </p>
      <h2>Changes and contact</h2>
      <p>
        We may update these terms and will post the new date above. Questions: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </LegalPage>
  );
}
