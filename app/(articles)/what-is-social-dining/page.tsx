
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "What Is Social Dining? Meaning, Benefits & Experiences | BYOBite",
  description:
    "Discover what social dining means, how shared meals bring people together, and why social dining experiences are a great way to meet new people and build connections.",
  alternates: {
    canonical: "https://bringyourownbite.com/what-is-social-dining",
  },
  openGraph: {
    title: "What Is Social Dining? A Guide to Shared Dining Experiences | BYOBite",
    description:
      "Learn about social dining, its benefits, and how shared meals create opportunities to meet people and enjoy food together.",
    url: "https://bringyourownbite.com/what-is-social-dining",
    siteName: "BYOBite",
    type: "article",
  },
};

const experiences = [
  {
    number: "01",
    title: "Hosted Dinner Gatherings",
    description:
      "A person hosts a meal and invites others to join. Guests come together to enjoy food, have conversations, and spend time with people they may be meeting for the first time.",
  },
  {
    number: "02",
    title: "Communal Dining",
    description:
      "Communal dining brings people together around a shared table. Instead of eating separately, participants enjoy a meal in a common setting and interact with one another.",
  },
  {
    number: "03",
    title: "Potluck Gatherings",
    description:
      "In a potluck, everyone contributes a dish or drink to the gathering. It is a simple way to share different foods while making the meal a collective experience.",
  },
  {
    number: "04",
    title: "Food Meetups",
    description:
      "Food meetups are informal gatherings where people connect over a shared interest in dining, trying new cuisines, discovering restaurants, or exploring local food.",
  },
  {
    number: "05",
    title: "Brunch and Picnic Gatherings",
    description:
      "Casual brunches and outdoor picnics create relaxed environments for people to enjoy food, meet others, and spend time together outside their usual routines.",
  },
  {
    number: "06",
    title: "Cultural Food Experiences",
    description:
      "People can share traditional dishes, explore different cuisines, and learn about the food customs and stories that are meaningful to different communities.",
  },
];

const benefits = [
  {
    title: "Meet New People",
    description:
      "Shared meals provide a natural setting to introduce yourself, start conversations, and connect with people outside your usual social circle.",
  },
  {
    title: "Discover Different Cuisines",
    description:
      "Eating together gives everyone an opportunity to try new dishes, exchange food recommendations, and learn about different culinary traditions.",
  },
  {
    title: "Build Meaningful Connections",
    description:
      "Spending time together over a meal can help people discover shared interests and develop relationships through repeated experiences.",
  },
  {
    title: "Make Everyday Dining More Social",
    description:
      "Social dining turns an ordinary meal into an opportunity to spend time with others rather than always eating alone or following the same routine.",
  },
  {
    title: "Share Experiences and Stories",
    description:
      "A shared table creates space for people to exchange stories, talk about their experiences, and learn from different perspectives.",
  },
  {
    title: "Feel Part of a Community",
    description:
      "Welcoming group meals can help people feel included and connected to others in their neighbourhood or wider community.",
  },
];

const tips = [
  {
    title: "Choose a gathering that interests you",
    description:
      "Look for a meal, cuisine, or food experience you would genuinely enjoy. A common interest makes it easier to start conversations.",
  },
  {
    title: "Be open to meeting different people",
    description:
      "Social dining can bring together people with different backgrounds, interests, and experiences. Approach the gathering with curiosity.",
  },
  {
    title: "Participate in the conversation",
    description:
      "Ask about favourite foods, cooking traditions, local recommendations, or what brought others to the gathering.",
  },
  {
    title: "Respect everyone's preferences",
    description:
      "Be considerate of dietary requirements, personal boundaries, cultural differences, and individual comfort levels.",
  },
  {
    title: "Make safety a priority",
    description:
      "For a first meeting, consider a public location, check the event and host details, and let someone you trust know your plans.",
  },
];

const faqs = [
  {
    question: "What is the meaning of social dining?",
    answer:
      "Social dining means sharing a meal with other people in a setting that encourages interaction and connection. It can include hosted dinners, communal meals, potlucks, food meetups, and other group dining experiences.",
  },
  {
    question: "How is social dining different from regular dining?",
    answer:
      "Regular dining can simply involve eating a meal, while social dining places additional emphasis on the people and interactions around the meal. The experience is about enjoying food together and connecting with others.",
  },
  {
    question: "What are examples of social dining experiences?",
    answer:
      "Examples include dinner parties, potluck gatherings, communal dining events, group brunches, food meetups, shared picnics, and cultural food gatherings.",
  },
  {
    question: "Can social dining help you make friends?",
    answer:
      "Yes. Social dining creates opportunities to meet people, have conversations, and discover shared interests. Friendships can develop naturally through these shared experiences over time.",
  },
  {
    question: "Do I need to know people before joining a social dining event?",
    answer:
      "Not always. Some gatherings welcome people who have never met before. Check the event details and participation expectations to find an experience that suits you.",
  },
  {
    question: "What is the difference between social dining and a potluck?",
    answer:
      "Social dining is a broad concept focused on enjoying meals and connecting with people. A potluck is one particular type of gathering where each guest brings a dish or drink to share.",
  },
  {
    question: "How can I participate in social dining?",
    answer:
      "You can join hosted dinners, community meals, food meetups, potlucks, and other group dining experiences. You can also organise your own gathering and invite others to share a meal.",
  },
];

export default function WhatIsSocialDiningPage() {
  return (
    <>
      <Header />

      <main className="bg-[#faf9f6] text-[#292820]">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-6 pb-16 pt-12 text-center ">
          <span className="mb-5 inline-block rounded-full bg-[#eeece4] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#827653]">
            Food · Community · Connection
          </span>

          <h1 className="mx-auto max-w-4xl text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
            What Is Social Dining?
            <span className="mt-3 block text-[#9a8967]">
              Discover the Joy of Sharing Meals and Meeting People
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#77756d] sm:text-lg">
            Social dining is about more than what is on your plate. It is
            about bringing people together through shared meals, interesting
            conversations, new food experiences, and meaningful connections.
          </p>
        </section>

        {/* Definition */}
        <section className="mx-auto max-w-4xl px-6 pb-16">
          <div className="rounded-3xl bg-[#efede6] p-7 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
              Understanding social dining
            </p>

            <h2 className="mt-4 text-2xl font-medium sm:text-3xl">
              Social Dining Meaning: Food That Brings People Together
            </h2>

            <p className="mt-5 leading-8 text-[#69675f]">
              Social dining refers to the experience of sharing food with
              other people in an environment that encourages conversation,
              interaction, and connection. Rather than focusing only on the
              meal, social dining makes the people around the table an
              important part of the experience.
            </p>

            <p className="mt-4 leading-8 text-[#69675f]">
              It can happen at a dinner party, a local restaurant, a
              community gathering, a potluck, or a casual picnic. The setting
              can be simple or organised, but the idea remains the same:
              people come together to enjoy food and each other's company.
            </p>

            <p className="mt-4 leading-8 text-[#69675f]">
              Social dining can be a way to meet new people, spend time with
              friends, explore different cuisines, and become more connected
              to a local community.
            </p>
          </div>
        </section>

        {/* Experiences */}
        <section className="mx-auto max-w-5xl px-6 py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
              Explore different experiences
            </p>

            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
              6 Types of Social Dining Experiences
            </h2>

            <p className="mt-4 leading-8 text-[#77756d]">
              Social dining can take many forms. From a relaxed meal at
              someone's home to a group gathering in a local space, there
              are different ways to enjoy food with others.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {experiences.map((item) => (
              <article
                key={item.number}
                className="rounded-2xl border border-[#e9e6dd] bg-white p-7"
              >
                <span className="text-sm font-semibold tracking-widest text-[#a18e68]">
                  {item.number}
                </span>

                <h3 className="mt-4 text-xl font-medium">{item.title}</h3>

                <p className="mt-3 text-sm leading-7 text-[#77756d]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* Benefits */}
        <section className="bg-[#efede6] px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
                Why it matters
              </p>

              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                Benefits of Social Dining
              </h2>

              <p className="mt-4 leading-8 text-[#77756d]">
                Eating together can create opportunities that go beyond
                discovering good food. It gives people a reason to come
                together and spend time with one another.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {benefits.map((item) => (
                <article key={item.title} className="rounded-2xl bg-white p-6">
                  <h3 className="text-lg font-medium">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#77756d]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Social dining vs communal dining */}
        <section className="mx-auto max-w-4xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
            Understanding the terms
          </p>

          <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
            Social Dining vs Communal Dining
          </h2>

          <p className="mt-5 leading-8 text-[#77756d]">
            Social dining and communal dining are closely related concepts.
            Both involve people enjoying food together, but they can place
            emphasis on slightly different aspects of the experience.
          </p>

          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <div className="rounded-2xl border border-[#e9e6dd] bg-white p-7">
              <h3 className="text-xl font-medium">Social Dining</h3>
              <p className="mt-3 text-sm leading-7 text-[#77756d]">
                Focuses on the social experience of eating together,
                including conversations, meeting people, sharing interests,
                and building connections through food.
              </p>
            </div>

            <div className="rounded-2xl border border-[#e9e6dd] bg-white p-7">
              <h3 className="text-xl font-medium">Communal Dining</h3>
              <p className="mt-3 text-sm leading-7 text-[#77756d]">
                Usually describes people sharing a common dining space or
                table. It often involves a collective meal and a shared
                dining environment.
              </p>
            </div>
          </div>

          <p className="mt-6 text-sm leading-7 text-[#77756d]">
            The terms often overlap. A communal meal can also be a social
            dining experience when people use the opportunity to interact
            and connect.
          </p>
        </section>

        {/* How to get started */}
        <section className="bg-[#efede6] px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
              Getting started
            </p>

            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
              How to Get Started With Social Dining
            </h2>

            <p className="mt-5 leading-8 text-[#77756d]">
              If you want to make your meals more social, start with
              experiences that feel comfortable and interesting to you.
              You do not need to organise something elaborate.
            </p>

            <div className="mt-9 space-y-6">
              {tips.map((tip, index) => (
                <div key={tip.title} className="flex gap-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-sm font-semibold text-[#9a8967]">
                    {index + 1}
                  </span>

                  <div>
                    <h3 className="text-lg font-medium">{tip.title}</h3>
                    <p className="mt-2 text-sm leading-7 text-[#77756d]">
                      {tip.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* BYOBite */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-5xl rounded-3xl bg-[#303126] px-7 py-14 text-center text-white sm:px-16 sm:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c4b58e]">
              Experience social dining with BYOBite
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-medium leading-tight sm:text-5xl">
              Discover Places. Meet People. Share a Bite.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-[#d0d0c7]">
              BYOBite brings people together through shared food experiences.
              Discover a gathering and join a Bite, or host your own and
              invite others to share a meal. Because food is even better
              when it brings people together.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/join-a-bite"
                className="rounded-full bg-[#e9dfc6] px-7 py-3.5 text-sm font-medium text-[#303126] transition hover:bg-white"
              >
                Join a Bite
              </Link>

              <Link
                href="/host-a-bite"
                className="rounded-full border border-white/30 px-7 py-3.5 text-sm font-medium text-white transition hover:bg-white/10"
              >
                Host a Bite
              </Link>
            </div>
          </div>
        </section>

        {/* Related articles */}
        <section className="mx-auto max-w-4xl px-6 pb-20">
          <h2 className="text-2xl font-medium sm:text-3xl">
            Explore More About Food and Connections
          </h2>

          <p className="mt-4 leading-8 text-[#77756d]">
            Continue exploring how shared meals can help people connect
            and create memorable experiences.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link
              href="/meet-new-people-through-food"
              className="rounded-2xl border border-[#e9e6dd] bg-white p-6 transition hover:border-[#b8a783]"
            >
              <span className="text-xs uppercase tracking-widest text-[#9a8967]">
                Social connections
              </span>
              <h3 className="mt-3 text-lg font-medium">
                Meet New People Through Food
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#77756d]">
                Discover how shared meals can create opportunities for
                conversations and friendships.
              </p>
            </Link>

            <Link
              href="/what-is-a-potluck-party"
              className="rounded-2xl border border-[#e9e6dd] bg-white p-6 transition hover:border-[#b8a783]"
            >
              <span className="text-xs uppercase tracking-widest text-[#9a8967]">
                Food gatherings
              </span>
              <h3 className="mt-3 text-lg font-medium">
                What Is a Potluck Party?
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#77756d]">
                Learn how potluck parties work and how everyone can
                contribute to a shared meal.
              </p>
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="mx-auto max-w-4xl px-6 pb-24">
          <h2 className="text-3xl font-medium sm:text-4xl">
            Frequently Asked Questions About Social Dining
          </h2>

          <div className="mt-8 divide-y divide-[#e6e2d8] border-y border-[#e6e2d8]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-6">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-medium">
                  {faq.question}
                  <span className="text-xl text-[#9a8967] transition group-open:rotate-45">
                    +
                  </span>
                </summary>

                <p className="mt-4 max-w-3xl text-sm leading-7 text-[#77756d]">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
