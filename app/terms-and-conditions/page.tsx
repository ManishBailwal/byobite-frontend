
import type { ReactNode } from "react";
import PolicyPageLayout from "@/components/PolicyPageLayout";

const sections: { title: string; content: ReactNode }[] = [
  {
    title: "About these terms",
    content: (
      <>
        <p>
          These Terms & Conditions govern your access to and use of BYOBite,
          a social food-gathering platform operated by MudBloom.
        </p>
        <p>
          By accessing or using BYOBite, you agree to these terms. If you
          do not agree, please do not use the platform.
        </p>
        <p>
          BYOBite is designed to help people connect through shared meals
          and gatherings. Features, availability and payment options may
          vary by location and may change as the platform develops.
        </p>
      </>
    ),
  },
  {
    title: "Eligibility and your account",
    content: (
      <>
        <p>
          BYOBite is intended for adults aged 21 or older. By using the
          platform, you confirm that you meet this requirement and can
          legally agree to these terms.
        </p>
        <p>
          You agree to provide accurate, current information when
          submitting a request or creating a gathering. You must not
          impersonate another person or use someone else’s contact
          information without permission.
        </p>
        <p>
          You are responsible for the information you submit and for
          notifying us if it needs to be corrected.
        </p>
      </>
    ),
  },
  {
    title: "Using Join a Bite",
    content: (
      <>
        <p>
          Join a Bite allows users to express interest in or request
          participation in a gathering. Submitting a form or request does
          not, by itself, guarantee a place or confirm a booking.
        </p>
        <p>
          A booking is confirmed only when BYOBite or the relevant
          organiser communicates confirmation through the stated process.
          Please review the gathering details, eligibility requirements,
          price and applicable conditions before committing.
        </p>
        <p>
          Where a gathering is provided by BYOBite or MudBloom, any
          applicable participation fee will be disclosed before payment.
          Do not assume that every gathering is free.
        </p>
      </>
    ),
  },
  {
    title: "Using Host a Bite",
    content: (
      <>
        <p>
          Host a Bite allows users to submit information about a gathering
          they wish to organise. Submitting a hosting form does not
          guarantee publication, attendance or a successful event.
        </p>
        <p>Hosts are responsible for:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Providing accurate event details, dates, prices and capacity.</li>
          <li>
            Having the permission and legal authority needed to use the
            proposed venue.
          </li>
          <li>
            Communicating relevant gathering arrangements and changes
            honestly.
          </li>
          <li>
            Complying with applicable laws, venue rules and reasonable
            safety requirements.
          </li>
          <li>
            Treating participants respectfully and not engaging in
            harassment, discrimination, fraud or other harmful conduct.
          </li>
        </ul>
        <p>
          BYOBite may review, decline, remove or suspend a listing that
          violates these terms, appears misleading or creates a reasonable
          safety, legal or platform-integrity concern.
        </p>
      </>
    ),
  },
  {
    title: "Founding Host offer",
    content: (
      <>
        <p>
          During the launch period, BYOBite intends to offer the first
          100 eligible hosts one free hosting listing each.
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            The offer is limited to one qualifying listing per eligible
            host, not one free listing per event.
          </li>
          <li>
            Eligibility depends on the host being among the first 100
            qualifying hosts under the offer.
          </li>
          <li>
            The offer applies to the listing fee only. It does not
            automatically waive participant charges, payment-provider
            fees or other charges that are separately and clearly
            disclosed.
          </li>
          <li>
            The offer has no cash value and cannot be transferred unless
            BYOBite expressly agrees otherwise.
          </li>
        </ul>
        <p>
          BYOBite will communicate applicable eligibility conditions
          before a host relies on the offer. We will not apply a new
          hosting fee to a host without disclosing that fee in advance.
        </p>
      </>
    ),
  },
  {
    title: "Prices, payments and fees",
    content: (
      <>
        <p>
          Prices and any applicable platform or hosting fees will be
          communicated before the relevant transaction. You should not
          proceed unless you understand what the payment covers and
          who is receiving it.
        </p>
        <p>
          For gatherings provided by BYOBite or MudBloom, payments may
          be collected by MudBloom through an available payment method.
        </p>
        <p>
          For gatherings organised by independent hosts, the payment
          recipient and any platform fee will depend on the payment
          arrangement made available for that booking. We will disclose
          the applicable arrangement before payment.
        </p>
        <p>
          Host payments, transfers or settlements will only be offered
          through a payment arrangement that has been appropriately
          configured and approved where required. These terms do not
          promise that every host can automatically receive funds through
          BYOBite.
        </p>
        <p>
          Payment confirmation, cancellation rights and refund eligibility
          are governed by the information shown at checkout and our
          Cancellation & Refund Policy, subject to applicable law.
        </p>
      </>
    ),
  },
  {
    title: "Cancellations, changes and refunds",
    content: (
      <>
        <p>
          Gathering dates, venues, capacity and other details may change.
          If an organiser or BYOBite changes or cancels a confirmed
          gathering, we will communicate relevant information through
          the contact details available to us.
        </p>
        <p>
          Refund eligibility, deadlines, processing and any applicable
          exceptions are described in our Cancellation & Refund Policy
          and the terms presented for the specific booking.
        </p>
        <p>
          Nothing in these terms is intended to exclude consumer rights
          or other protections that cannot legally be excluded.
        </p>
      </>
    ),
  },
  {
    title: "Conduct and prohibited activities",
    content: (
      <>
        <p>You must not use BYOBite to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Commit fraud, misrepresent an event or mislead participants.</li>
          <li>Harass, threaten, exploit or discriminate against others.</li>
          <li>Publish unlawful, abusive or knowingly false information.</li>
          <li>
            Collect or misuse another person’s personal information
            without a lawful basis.
          </li>
          <li>
            Circumvent payment procedures or attempt to misuse the
            platform, its forms or its technical systems.
          </li>
        </ul>
        <p>
          You should report serious concerns or suspected misuse to
          BYOBite using the contact details below.
        </p>
      </>
    ),
  },
  {
    title: "Personal information",
    content: (
      <p>
        Our collection and use of personal information is explained in
        our{" "}
        <a
          href="/privacy-policy"
          className="font-semibold underline underline-offset-4"
        >
          Privacy Policy
        </a>
        . By using BYOBite, you acknowledge that information may be
        processed as described there and in any notices shown when
        you submit information.
      </p>
    ),
  },
  {
    title: "Third-party services and gatherings",
    content: (
      <>
        <p>
          BYOBite may use third-party services to support website
          operation, communications or payments. Those services may
          have their own terms and policies.
        </p>
        <p>
          Where an independent host organises a gathering, that host is
          responsible for the event details and the obligations assigned
          to them. BYOBite does not guarantee that every host, participant,
          venue or gathering will meet every user’s expectations.
        </p>
        <p>
          Participants should use reasonable judgement, follow venue
          requirements and take appropriate care when meeting people
          or attending gatherings.
        </p>
      </>
    ),
  },
  {
    title: "Suspension and availability",
    content: (
      <>
        <p>
          We may restrict access, suspend an account or remove a listing
          where reasonably necessary to enforce these terms, protect users,
          investigate suspected misuse or comply with law.
        </p>
        <p>
          We aim to keep BYOBite available and useful, but we do not
          guarantee uninterrupted or error-free access. Features may be
          changed, paused or discontinued as the platform evolves.
        </p>
      </>
    ),
  },
  {
    title: "Liability and applicable law",
    content: (
      <>
        <p>
          To the extent permitted by applicable law, you are responsible
          for your own conduct and for the accuracy of the information
          you provide through BYOBite.
        </p>
        <p>
          Nothing in these terms excludes or limits liability, consumer
          rights or other obligations where doing so would be unlawful.
          Any limitations that apply will operate only to the extent
          permitted by applicable law.
        </p>
        <p>
          These terms are subject to applicable laws. Mandatory rights
          and protections in the country where you live may also apply.
        </p>
      </>
    ),
  },
  {
    title: "Changes to these terms",
    content: (
      <p>
        We may update these terms as BYOBite introduces new features,
        payment arrangements or services. The latest version will be
        published on this page with its updated date. Material changes
        will be communicated where required by law.
      </p>
    ),
  },
  {
    title: "Contact BYOBite",
    content: (
      <>
        <p>
          For questions about these terms, hosting, joining a Bite or
          payments, contact our team:
        </p>
        <p>
          <strong>BYOBite — operated by MudBloom</strong>
          <br />
          Email:{" "}
          <a
            href="mailto:hello@bringyourownbite.com"
            className="font-semibold underline underline-offset-4"
          >
            hello@bringyourownbite.com
          </a>
          <br />
          Website:{" "}
          <a
            href="https://bringyourbite.com"
            className="font-semibold underline underline-offset-4"
          >
            bringyourbite.com
          </a>
        </p>
      </>
    ),
  },
];

export default function TermsAndConditionsPage() {
  return (
    <PolicyPageLayout
      type="terms"
      title={
        <>
          Good company.
          <br />
          <span className="font-normal italic" style={{ color: "#A65F43" }}>
            Clear ground rules.
          </span>
        </>
      }
      description="A few thoughtful ground rules help everyone feel comfortable sharing a meal, hosting a gathering and finding their people."
      sections={sections}
    />
  );
}
