
import type { ReactNode } from "react";
import PolicyPageLayout from "@/components/PolicyPageLayout";

const sections: { title: string; content: ReactNode }[] = [
  {
    title: "Our commitment to child safety",
    content: (
      <>
        <p>
          At BYOBite, the safety and well-being of our community are
          important to us. We are committed to maintaining a safe,
          respectful environment and have zero tolerance for child
          sexual abuse and exploitation (CSAE).
        </p>
        <p>
          These Child Safety Standards explain our approach to
          preventing, identifying, reporting and addressing child
          safety concerns on the BYOBite platform.
        </p>
      </>
    ),
  },
  {
    title: "Age restrictions",
    content: (
      <>
        <p>
          BYOBite is intended exclusively for adults aged 21 and above.
          Individuals under the age of 18 are strictly prohibited from
          creating accounts or accessing and participating in activities
          on the platform.
        </p>
        <p>
          We do not knowingly permit children to use BYOBite. If we
          become aware that an account belongs to a minor, we may take
          appropriate action, including account suspension or removal.
        </p>
      </>
    ),
  },
  {
    title: "Zero tolerance for child exploitation",
    content: (
      <>
        <p>
          BYOBite strictly prohibits any content, behaviour or activity
          involving the sexual abuse or exploitation of children.
        </p>
        <p>Prohibited activities include:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>
            Creating, uploading, sharing or distributing child sexual
            abuse material (CSAM).
          </li>
          <li>
            Sexual exploitation, grooming or solicitation of minors.
          </li>
          <li>
            Attempting to contact or exploit children through the
            platform.
          </li>
          <li>
            Content that promotes, encourages or facilitates child
            abuse or exploitation.
          </li>
          <li>
            Any behaviour that endangers the safety or well-being
            of children.
          </li>
        </ul>
        <p>
          Violations may result in immediate content removal,
          account suspension or permanent termination.
        </p>
      </>
    ),
  },
  {
    title: "Reporting child safety concerns",
    content: (
      <>
        <p>
          Users can report suspected child exploitation, inappropriate
          behaviour or other child safety concerns to our team.
        </p>
        <p>
          To report a concern, contact us at:
        </p>
        <p>
          <a
            className="font-semibold underline underline-offset-4"
            href="mailto:hello@bringyourownbite.com"
          >
            hello@bringyourownbite.com
          </a>
        </p>
        <p>
          Please provide relevant details about the incident, account,
          content or activity so that we can investigate appropriately.
          Do not attach or forward suspected CSAM material.
        </p>
        <p>
          Reports will be reviewed seriously and handled with
          appropriate confidentiality.
        </p>
      </>
    ),
  },
  {
    title: "Moderation and enforcement",
    content: (
      <>
        <p>
          BYOBite takes appropriate action when violations of these
          standards are identified or reported.
        </p>
        <p>Depending on the circumstances, actions may include:</p>
        <ul className="list-disc space-y-2 pl-5">
          <li>Reviewing reported accounts and content.</li>
          <li>Removing prohibited content.</li>
          <li>Suspending or permanently terminating accounts.</li>
          <li>Restricting access to platform features.</li>
          <li>
            Escalating suspected child exploitation cases to
            appropriate authorities where legally required.
          </li>
        </ul>
      </>
    ),
  },
  {
    title: "Cooperation with authorities",
    content: (
      <p>
        BYOBite is committed to cooperating with relevant law
        enforcement agencies and child safety organizations where
        appropriate and legally required. We may preserve and disclose
        relevant information in response to valid legal requests or
        where necessary to address suspected child exploitation.
      </p>
    ),
  },
  {
    title: "Prevention and community responsibility",
    content: (
      <>
        <p>
          We encourage all members of the BYOBite community to behave
          respectfully and report suspicious or harmful activity.
        </p>
        <p>
          Users must follow our platform rules and community guidelines
          when hosting or joining gatherings. Any behaviour that
          threatens the safety of others is not tolerated.
        </p>
      </>
    ),
  },
  {
    title: "Child safety contact",
    content: (
      <>
        <p>
          For questions, concerns or reports relating to child safety,
          CSAE prevention or these standards, contact our designated
          team:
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
  {
    title: "Changes to these standards",
    content: (
      <p>
        We may update these Child Safety Standards as our platform,
        safety practices or applicable legal requirements evolve.
        The latest version will be published on this page with its
        updated date.
      </p>
    ),
  },
];

export default function ChildSafetyPage() {
  return (
    <PolicyPageLayout
      type="safety"
      title={
        <>
          Safety comes
          <br />
          <span
            className="font-normal italic"
            style={{ color: "#A65F43" }}
          >
            first.
          </span>
        </>
      }
      description="Building a respectful and welcoming community starts with protecting people. Learn about BYOBite's commitment to child safety and our zero-tolerance approach to exploitation."
      sections={sections}
    />
  );
}
