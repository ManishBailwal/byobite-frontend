
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";


const sections = [
  {
    title: "How Does a Potluck Party Work?",
    content:
      "A potluck party works by inviting a group of people to gather for a shared meal, with each guest contributing something to the table. The host usually provides the location, coordinates the gathering, and may arrange essentials such as plates, cutlery, and drinks. Guests bring dishes based on their preferences or an agreed theme.",
  },
  {
    title: "What Food Should You Bring to a Potluck?",
    content:
      "The best potluck dishes are easy to transport, simple to serve, and suitable for sharing. You can bring a homemade favourite, a side dish, a dessert, or a drink. It is helpful to coordinate with the host so the group has a good variety of food.",
  },
  {
    title: "How to Host a Potluck Party",
    content:
      "Start by choosing a date, inviting your guests, and deciding where everyone will meet. Share a simple list of food categories so guests can coordinate their contributions. Consider dietary preferences, provide enough serving space, and make sure everyone knows what to bring before the gathering.",
  },
];

const faqs = [
  {
    question: "What is the meaning of a potluck party?",
    answer:
      "A potluck party is a social gathering where each guest brings a food or drink item to share with the group. Everyone contributes to a shared meal rather than relying on one person to prepare all the food.",
  },
  {
    question: "What should I bring to a potluck party?",
    answer:
      "You can bring starters, main dishes, salads, snacks, desserts, or beverages. Choose something easy to transport and serve, and coordinate with the host to avoid too many people bringing the same dish.",
  },
  {
    question: "How many people are needed for a potluck?",
    answer:
      "There is no fixed number. A potluck can be organised with a small group of friends or a larger gathering. The important part is that everyone has an opportunity to contribute and enjoy the meal.",
  },
  {
    question: "Can a potluck party have a theme?",
    answer:
      "Yes. Popular themes include regional cuisines, homemade comfort food, vegetarian dishes, international food, brunch, and dessert gatherings. A theme can make planning easier and encourage guests to try something new.",
  },
  {
    question: "Is a potluck party a good way to meet new people?",
    answer:
      "Yes. Sharing food gives people a natural way to start conversations, exchange recipes, and connect. It can be a relaxed way to meet new people and build friendships.",
  },
];

export default function WhatIsAPotluckPartyPage() {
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
            What Is a Potluck Party?
            <span className="mt-2 block text-[#9a8967]">
              A Simple Way to Share Food and Bring People Together
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#77756d] sm:text-lg">
            A potluck party is more than a meal. It is a gathering where
            everyone brings something to share, creating an opportunity to
            enjoy different dishes, exchange stories, and connect with people.
          </p>
        </section>

        {/* Introduction */}
        <section className="mx-auto max-w-4xl px-6 pb-16">
          <div className="rounded-3xl bg-[#efede6] p-7 sm:p-12">
            <h2 className="text-2xl font-medium sm:text-3xl">
              Understanding the Meaning of a Potluck
            </h2>

            <p className="mt-5 leading-8 text-[#69675f]">
              A potluck is a shared meal where every guest contributes a dish
              or drink for everyone to enjoy. Instead of one person preparing
              the entire meal, the responsibility is shared among the group.
            </p>

            <p className="mt-4 leading-8 text-[#69675f]">
              Potluck gatherings can take place at homes, parks, workplaces,
              community spaces, or casual outdoor events. They are popular
              because they make hosting easier while allowing everyone to
              contribute something personal to the experience.
            </p>
          </div>
        </section>

        {/* How it works */}
        <section className="mx-auto max-w-5xl px-6 py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
              The basics
            </p>
            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
              How to Organise a Potluck Gathering
            </h2>
            <p className="mt-4 leading-8 text-[#77756d]">
              Organising a potluck does not have to be complicated. A little
              coordination helps make the gathering enjoyable for everyone.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {[
              {
                number: "01",
                title: "Choose a place and time",
                description:
                  "Pick a comfortable location and a time that works for your guests.",
              },
              {
                number: "02",
                title: "Invite your guests",
                description:
                  "Share the details and let everyone know that the gathering is a shared meal.",
              },
              {
                number: "03",
                title: "Coordinate the food",
                description:
                  "Ask guests what they plan to bring so you have a balanced selection of dishes.",
              },
              {
                number: "04",
                title: "Share the experience",
                description:
                  "Enjoy the food, discover new flavours, exchange stories, and get to know each other.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="rounded-2xl border border-[#e9e6dd] bg-white p-7"
              >
                <span className="text-sm font-semibold tracking-widest text-[#a18e68]">
                  {step.number}
                </span>
                <h3 className="mt-4 text-xl font-medium">{step.title}</h3>
                <p className="mt-3 text-sm leading-7 text-[#77756d]">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Detailed sections */}
        <section className="mx-auto max-w-4xl px-6 py-16">
          {sections.map((section, index) => (
            <article
              key={section.title}
              className="border-t border-[#e6e2d8] py-9"
            >
              <span className="text-xs font-semibold uppercase tracking-widest text-[#a18e68]">
                0{index + 1}
              </span>
              <h2 className="mt-3 text-2xl font-medium sm:text-3xl">
                {section.title}
              </h2>
              <p className="mt-5 leading-8 text-[#77756d]">
                {section.content}
              </p>
            </article>
          ))}
        </section>

        {/* Food ideas */}
        <section className="bg-[#efede6] px-6 py-20">
          <div className="mx-auto max-w-5xl">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
                Inspiration
              </p>
              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                Potluck Party Food Ideas
              </h2>
              <p className="mt-4 leading-8 text-[#77756d]">
                Not sure what to bring? Here are a few ideas that work well
                for shared meals and group gatherings.
              </p>
            </div>

            <div className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {[
                ["Starters & Snacks", "Finger foods, dips, sandwiches, and appetisers."],
                ["Main Dishes", "Pasta, rice dishes, casseroles, and homemade favourites."],
                ["Side Dishes", "Fresh salads, roasted vegetables, and shared sides."],
                ["Desserts", "Cakes, cookies, brownies, and seasonal treats."],
                ["Drinks", "Fresh juices, lemonade, mocktails, and other beverages."],
                ["Regional Specialities", "A dish that represents your culture or hometown."],
              ].map(([title, description]) => (
                <div
                  key={title}
                  className="rounded-2xl bg-white p-6"
                >
                  <h3 className="text-lg font-medium">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#77756d]">
                    {description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Benefits */}
        <section className="mx-auto max-w-4xl px-6 py-20">
          <h2 className="text-3xl font-medium sm:text-4xl">
            Why Are Potluck Parties So Popular?
          </h2>

          <p className="mt-5 leading-8 text-[#77756d]">
            Potluck gatherings make shared dining accessible and enjoyable.
            They are not just about food; they create opportunities for
            people to participate, contribute, and spend time together.
          </p>

          <ul className="mt-7 space-y-4">
            {[
              "Everyone gets to contribute something meaningful.",
              "Guests can discover new cuisines and homemade recipes.",
              "Hosting becomes easier because food preparation is shared.",
              "Shared meals create natural opportunities for conversation.",
              "They can bring together friends, neighbours, colleagues, and new people.",
            ].map((benefit) => (
              <li key={benefit} className="flex gap-3 leading-7 text-[#69675f]">
                <span className="mt-1 text-[#9a8967]">✦</span>
                {benefit}
              </li>
            ))}
          </ul>
        </section>

        {/* BYOBite CTA */}
        <section className="px-6 pb-20">
          <div className="mx-auto max-w-5xl rounded-3xl bg-[#303126] px-7 py-14 text-center text-white sm:px-16 sm:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c4b58e]">
              Discover BYOBite
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-medium leading-tight sm:text-5xl">
              Good Food Is Better When Shared
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-[#d0d0c7]">
              BYOBite brings people together through shared food experiences.
              Discover a gathering, meet new people, or host your own bite
              and create meaningful connections around food.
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

        {/* FAQs */}
        <section className="mx-auto max-w-4xl px-6 pb-24">
          <h2 className="text-3xl font-medium sm:text-4xl">
            Frequently Asked Questions About Potluck Parties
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
