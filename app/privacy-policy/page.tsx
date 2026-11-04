
import type { ReactNode } from "react";
import PolicyPageLayout from "@/components/PolicyPageLayout";

const sections: { title: string; content: ReactNode }[] = [
  {
    title: "Who we are",
    content: (
      <>
        <p>
          BYOBite is a social food-gathering platform that helps people
          connect through shared meals and gatherings. BYOBite is operated
          by MudBloom, a technology business that develops software,
          websites and digital platforms.
        </p>
        <p>
          In this policy, “BYOBite”, “we”, “us” and “our” refer to the
          BYOBite platform and its operator, MudBloom.
        </p>
      </>
    ),
  },
  {
    title: "Information we collect",
    content: (
      <>
        <p>
          We collect information that you choose to provide when using
          BYOBite, contacting us, or expressing interest in hosting or
          joining a Bite.
        </p>
        <p>This may include:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Your name and email address.</li>
          <li>
            Details and preferences you provide about a gathering,
            hosting request or participation request.
          </li>
          <li>
            Messages, questions and other information you send to us.
          </li>
          <li>
            Information you provide when contacting us about a booking,
            payment, cancellation or refund.
          </li>
        </ul>
        <p>
          The information requested will depend on the feature you use.
          Please do not submit sensitive personal information unless it is
          genuinely necessary and specifically requested.
        </p>
      </>
    ),
  },
  {
    title: "How we use your information",
    content: (
      <>
        <p>We may use your information to:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Respond to enquiries and provide customer support.</li>
          <li>Review and coordinate requests to host or join a Bite.</li>
          <li>
            Communicate relevant gathering details, confirmations or
            changes where those services are available.
          </li>
          <li>
            Administer the platform, improve its features and protect
            against misuse.
          </li>
          <li>
            Process and support payments, cancellations or refunds when
            payment features are enabled.
          </li>
          <li>
            Comply with applicable legal obligations and resolve disputes.
          </li>
        </ul>
        <p>
          We aim to use personal information only for purposes that are
          relevant to your interaction with BYOBite.
        </p>
      </>
    ),
  },
  {
    title: "Forms and email communication",
    content: (
      <>
        <p>
          Our current contact form prepares an email using your device’s
          email application. When you submit it, your email application
          should open with the message ready for you to send. You must send
          the email to complete that enquiry.
        </p>
        <p>
          This contact form does not, by itself, send the message to a
          BYOBite database. Your email provider may process the message
          according to its own privacy practices.
        </p>
        <p>
          Other BYOBite forms or features may use different submission
          methods. Where we collect information through those features,
          we will handle it according to this policy and any applicable
          notices shown at the point of collection.
        </p>
      </>
    ),
  },
  {
    title: "When information may be shared",
    content: (
      <>
        <p>
          We do not sell your personal information to third parties.
          We may share relevant information in limited circumstances:
        </p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            <strong>With hosts or participants:</strong> where reasonably
            necessary to coordinate a gathering or fulfil a booking, and
            consistent with the information provided to you.
          </li>
          <li>
            <strong>With service providers:</strong> such as email,
            hosting, security and payment service providers, when needed
            to operate the platform.
          </li>
          <li>
            <strong>For legal or safety reasons:</strong> when disclosure
            is required by law or reasonably necessary to address fraud,
            misuse, safety concerns or legal claims.
          </li>
          <li>
            <strong>With your direction:</strong> when you ask us to share
            information or otherwise consent to the sharing.
          </li>
        </ul>
        <p>
          We aim to limit sharing to information relevant to the
          particular purpose.
        </p>
      </>
    ),
  },
  {
    title: "Payments and third-party services",
    content: (
      <>
        <p>
          If payment features become available, payments may be processed
          by an external payment provider, such as Razorpay, subject to the
          payment arrangement approved for the relevant service.
        </p>
        <p>
          Payment providers may collect or process information under their
          own terms and privacy policies. We do not ask you to send card
          details or payment passwords to us by email.
        </p>
        <p>
          The information shared with a host and the way funds are
          processed will depend on the specific booking and payment flow.
          We will explain relevant payment terms before you complete a
          transaction.
        </p>
      </>
    ),
  },
  {
    title: "Cookies and technical information",
    content: (
      <>
        <p>
          When you visit a website, the website’s hosting, security and
          technical services may process information such as IP address,
          browser type, device information and access logs. The information
          actually collected depends on our website configuration and
          service providers.
        </p>
        <p>
          If BYOBite uses non-essential cookies, analytics or similar
          tracking technologies, we will provide any notices or choices
          required by applicable law.
        </p>
      </>
    ),
  },
  {
    title: "Data retention and security",
    content: (
      <>
        <p>
          We retain personal information for as long as reasonably
          necessary for the purpose for which it was collected, including
          responding to enquiries, administering bookings, resolving
          disputes and meeting legal obligations.
        </p>
        <p>
          We take reasonable steps to protect information, but no
          internet transmission or electronic storage system can be
          guaranteed to be completely secure.
        </p>
      </>
    ),
  },
  {
    title: "Your choices and rights",
    content: (
      <>
        <p>
          Depending on the laws that apply to you, you may have rights to
          request access to, correction of or deletion of your personal
          information, or to object to or restrict certain processing.
        </p>
        <p>
          To make a privacy request, email{" "}
          <a
            className="font-semibold underline underline-offset-4"
            href="mailto:hello@bringyourownbite.com"
          >
            hello@bringyourownbite.com
          </a>
          . We may need to verify your identity before acting on a request,
          and some information may need to be retained where the law
          requires it.
        </p>
      </>
    ),
  },
  {
    title: "Children’s privacy",
    content: (
      <p>
        BYOBite is intended for adults. If you believe a child has
        provided personal information to us, please contact us so we can
        review the situation and take appropriate action.
      </p>
    ),
  },
  {
    title: "Changes to this policy",
    content: (
      <p>
        We may update this policy as BYOBite develops, our services change
        or legal requirements evolve. The latest version will be published
        on this page with its updated date. Please review it periodically.
      </p>
    ),
  },
  {
    title: "Contact us",
    content: (
      <>
        <p>
          If you have questions or concerns about this Privacy Policy or
          how your information is handled, contact:
        </p>
        <p>
          <strong>BYOBite — operated by MudBloom</strong>
          <br />
          Email:{" "}
          <a
            className="font-semibold underline underline-offset-4"
            href="mailto:hello@bringyourownbite.com"
          >
            hello@bringyourownbite.com
          </a>
          <br />
          Website:{" "}
          <a
            className="font-semibold underline underline-offset-4"
            href="https://bringyourbite.com"
          >
            bringyourbite.com
          </a>
        </p>
      </>
    ),
  },
];

export default function PrivacyPolicyPage() {
  return (
    <PolicyPageLayout
      type="privacy"
      title={
        <>
          Your trust is
          <br />
          <span className="font-normal italic" style={{ color: "#A65F43" }}>
            personal.
          </span>
        </>
      }
      description="We believe good connections start with trust. Here is how BYOBite handles the information you share with us."
      sections={sections}
    />
  );
}
