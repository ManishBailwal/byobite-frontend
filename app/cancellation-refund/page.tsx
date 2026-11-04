
import type { ReactNode } from "react";
import PolicyPageLayout from "@/components/PolicyPageLayout";

const sections: { title: string; content: ReactNode }[] = [
  {
    title: "Our cancellation and refund approach",
    content: (
      <>
        <p>
          At BYOBite, we want every gathering to be a positive experience.
          This policy explains how cancellations, changes and refund
          requests are handled for gatherings arranged through our
          platform.
        </p>
        <p>
          BYOBite is operated by MudBloom. The cancellation and refund
          arrangements may differ depending on whether a gathering is
          organised by BYOBite or by an independent host. The applicable
          terms will be communicated before payment.
        </p>
      </>
    ),
  },
  {
    title: "If you cancel your participation",
    content: (
      <>
        <p>
          If you can no longer attend a Bite, please contact BYOBite or
          the relevant organiser as soon as possible using the contact
          details provided for the gathering.
        </p>
        <p>
          Whether you qualify for a refund depends on the cancellation
          terms shown for that particular gathering before payment,
          including any applicable deadline or non-refundable charge.
        </p>
        <p>
          Please review those terms before completing your booking.
          If no specific cancellation terms have been provided, contact
          us before assuming that a payment is refundable or non-refundable.
        </p>
      </>
    ),
  },
  {
    title: "If a host cancels a gathering",
    content: (
      <>
        <p>
          If an independent host cancels a confirmed gathering, BYOBite
          will communicate relevant information when it is notified.
          Where a refund is due under the applicable booking terms or
          law, we will help direct the request through the appropriate
          payment process.
        </p>
        <p>
          If BYOBite or MudBloom cancels a gathering that it provides,
          any refund will be handled according to the terms presented
          for that booking and applicable law.
        </p>
        <p>
          If a host changes the date, venue or other important details,
          contact us if the change affects your ability to attend.
          The available options will depend on the circumstances and
          applicable booking terms.
        </p>
      </>
    ),
  },
  {
    title: "How to request a refund",
    content: (
      <>
        <p>
          To request a cancellation or refund, email us at{" "}
          <a
            href="mailto:hello@bringyourownbite.com"
            className="font-semibold underline underline-offset-4"
          >
            hello@bringyourownbite.com
          </a>
          .
        </p>
        <p>Please include the following where available:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Your name and email address used for the booking.</li>
          <li>The name and date of the gathering.</li>
          <li>Your booking reference or payment reference, if available.</li>
          <li>A brief explanation of your request.</li>
        </ul>
        <p>
          Please do not email full card numbers, passwords, payment
          PINs or other sensitive payment credentials.
        </p>
      </>
    ),
  },
  {
    title: "Refund processing",
    content: (
      <>
        <p>
          If a refund is approved, the processing method and expected
          timeframe will depend on the payment provider, the original
          payment method and the applicable payment arrangement.
        </p>
        <p>
          We will communicate any available processing information
          when the refund is arranged. A refund may take additional
          time to appear in your account after it has been initiated.
        </p>
        <p>
          Where a payment was made to an independent host through an
          approved payment arrangement, the refund may require
          coordination with that host or the payment provider.
          We will explain the appropriate process for the booking.
        </p>
      </>
    ),
  },
  {
    title: "Hosting fees and the Founding Host offer",
    content: (
      <>
        <p>
          Eligible hosts among the first 100 qualifying hosts may
          receive one free hosting listing under the Founding Host offer.
          This offer covers the eligible listing fee only and does not
          automatically make other charges or participant payments free.
        </p>
        <p>
          If a paid hosting service or fee is introduced, its cancellation
          and refund terms will be disclosed before payment. Do not assume
          a hosting fee is refundable unless the applicable terms say so
          or a refund is required by law.
        </p>
      </>
    ),
  },
  {
    title: "Exceptions and consumer rights",
    content: (
      <p>
        This policy does not limit any consumer rights or other legal
        protections that cannot lawfully be excluded. If the law gives
        you a right to a refund or another remedy, that right continues
        to apply.
      </p>
    ),
  },
  {
    title: "Contact us",
    content: (
      <>
        <p>
          If you have questions about a cancellation or refund, contact
          the BYOBite team.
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

export default function CancellationRefundPage() {
  return (
    <PolicyPageLayout
      type="terms"
      title={
        <>
          Plans can change.
          <br />
          <span className="font-normal italic" style={{ color: "#A65F43" }}>
            We understand.
          </span>
        </>
      }
      description="Our cancellation and refund policy explains what happens when plans change, a gathering is cancelled, or you need help with a payment."
      sections={sections}
    />
  );
}
