
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "How to Make Friends in a New City: 10 Practical Tips | BYOBite",
  description:
    "New to a city and finding it difficult to make friends? Discover 10 practical ways to meet new people, build connections, and create a social life in a new city.",
  alternates: {
    canonical:
      "https://bringyourownbite.com/how-to-make-friends-in-a-new-city",
  },
  openGraph: {
    title: "How to Make Friends in a New City | BYOBite",
    description:
      "Explore practical ways to meet people, make friends, and build meaningful connections when moving to a new city.",
    url: "https://bringyourownbite.com/how-to-make-friends-in-a-new-city",
    siteName: "BYOBite",
    type: "article",
  },
};

const tips = [
  {
    number: "01",
    title: "Explore your neighbourhood",
    description:
      "Start by getting familiar with the area around you. Visit local cafés, parks, libraries, markets, and community spaces. Becoming a regular somewhere can make it easier to recognise familiar faces and start conversations naturally.",
  },
  {
    number: "02",
    title: "Join local events and social gatherings",
    description:
      "Look for community events, food festivals, workshops, cultural activities, and group gatherings. These events bring people together around shared interests and give you an easy reason to start talking.",
  },
  {
    number: "03",
    title: "Try social dining experiences",
    description:
      "Food can make meeting new people feel more comfortable. Joining a group meal, dinner meetup, or potluck gives everyone something to share and talk about. You don't need to know anyone beforehand to enjoy the experience.",
  },
  {
    number: "04",
    title: "Find groups that match your interests",
    description:
      "Whether you enjoy photography, fitness, books, music, cooking, or outdoor activities, look for groups where people share your interests. Common ground makes the first conversation easier.",
  },
  {
    number: "05",
    title: "Say yes to invitations",
    description:
      "When someone invites you for coffee, a walk, or a group activity, consider accepting. You don't have to attend everything, but being open to invitations can help you discover new people and places.",
  },
  {
    number: "06",
    title: "Make the first move",
    description:
      "You don't always have to wait for someone else to start a conversation. A simple introduction, compliment, or question about the event you're attending can be enough to break the ice.",
  },
  {
    number: "07",
    title: "Become a regular somewhere",
    description:
      "Visit the same café, attend the same class, or participate in a recurring community activity. Seeing the same people regularly creates opportunities for familiar conversations and stronger connections.",
  },
  {
    number: "08",
    title: "Use social platforms to discover activities",
    description:
      "Online communities and social platforms can help you discover local meetups, interest-based groups, and activities. Use them as a starting point to find real-world experiences and meet people in person.",
  },
  {
    number: "09",
    title: "Organise a small get-together",
    description:
      "You don't need a large group or an elaborate plan. Invite a few acquaintances for coffee, a casual meal, or a picnic. Taking the initiative can help turn new acquaintances into friendships.",
  },
  {
    number: "10",
    title: "Give friendships time to grow",
    description:
      "Building meaningful friendships rarely happens overnight. Stay in touch, follow up after meeting someone, and make time for shared activities. Consistency is often more important than meeting lots of people.",
  },
];

const faqs = [
  {
    question: "How long does it take to make friends in a new city?",
    answer:
      "There is no fixed timeline. Some people connect quickly, while others need several weeks or months to develop friendships. Regularly attending social activities, staying open to conversations, and following up with people can help.",
  },
  {
    question: "How can I make friends in a new city if I am shy?",
    answer:
      "Start with smaller, structured activities such as workshops, hobby groups, casual dinners, or community events. Having a shared activity gives you something to talk about and can make social interactions feel less intimidating.",
  },
  {
    question: "How do I meet people when I don't know anyone in a new city?",
    answer:
      "Explore local events, join interest-based groups, attend community gatherings, and try social dining experiences. These activities allow you to meet people without needing an existing social circle.",
  },
  {
    question: "Can I make friends through food and dining experiences?",
    answer:
      "Yes. Shared meals create a natural setting for conversation. Dinner meetups, potlucks, and group dining experiences give people an opportunity to connect over food and discover common interests.",
  },
  {
    question: "What should I do if I feel lonely after moving?",
    answer:
      "Give yourself time to adjust while taking small steps towards building a social routine. Explore your surroundings, reconnect with people you meet, and participate in activities you genuinely enjoy. If loneliness feels overwhelming or persistent, consider reaching out to someone you trust or a professional.",
  },
  {
    question: "How can BYOBite help me meet people in a new city?",
    answer:
      "BYOBite is built around bringing people together through shared food experiences. You can explore opportunities to join a Bite or host one, creating a setting where people can meet, share a meal, and get to know one another.",
  },
];

export default function MakeFriendsInNewCityPage() {
  return (
    <>
      <Header />

      <main className="bg-[#faf9f6] text-[#25271f]">
        {/* HERO */}
        <section className="px-6 pb-16 pt-12 md:px-10 md:pb-24 ">
          <div className="mx-auto max-w-4xl">
            <Link
              href="/blog"
              className="mb-8 inline-flex items-center gap-2 text-sm text-[#858477] transition hover:text-[#6f7954]"
            >
              <span aria-hidden="true">←</span>
              Back to the BYOBite Journal
            </Link>

            <div className="mb-6 flex flex-wrap items-center gap-3 text-xs font-medium uppercase tracking-[0.18em] text-[#8b896f]">
              <span>Friendship & Connection</span>
              <span className="h-1 w-1 rounded-full bg-[#aaa58f]" />
              <span>8 min read</span>
            </div>

            <h1 className="max-w-4xl text-4xl font-medium leading-[1.15] tracking-tight md:text-6xl">
              How to Make Friends in a New City: 10 Practical Ways to Build
              Your Social Life
            </h1>

            <p className="mt-7 max-w-2xl text-lg leading-8 text-[#77776b]">
              Moving to a new city is an exciting opportunity to start fresh.
              But when familiar faces and routines are left behind, building
              new friendships can feel challenging. Here are practical ways
              to meet people, create connections, and make your new city feel
              more like home.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3 text-sm text-[#858477]">
              <span>By BYOBite Editorial Team</span>
              <span className="h-1 w-1 rounded-full bg-[#aaa58f]" />
              <span>Friendship, Food & Community</span>
            </div>
          </div>
        </section>

        {/* ARTICLE INTRO */}
        <section className="px-6 pb-16 md:px-10">
          <div className="mx-auto max-w-3xl border-y border-[#e8e5dc] py-10">
            <p className="text-lg leading-9 text-[#55564c]">
              A new city can offer new opportunities, experiences, and
              possibilities. At the same time, it can take a while to find
              your people. You might know where to shop, which places to
              visit, and how to get around, but still wonder where to meet
              people you can genuinely connect with.
            </p>

            <p className="mt-5 text-lg leading-9 text-[#55564c]">
              The good news is that friendships don't always begin with
              planned introductions. They often grow from everyday
              experiences: attending an event, joining a shared activity,
              having coffee, or sitting down for a meal with new people.
            </p>

            <p className="mt-5 text-lg leading-9 text-[#55564c]">
              If you're wondering how to make friends in a new city, start
              with small opportunities to connect. You don't need to build
              an entire social circle at once. You just need to take the
              first step.
            </p>
          </div>
        </section>

        {/* TIPS */}
        <section className="px-6 pb-20 md:px-10">
          <div className="mx-auto max-w-4xl">
            <div className="mb-12">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b896f]">
                A practical guide
              </p>
              <h2 className="mt-4 text-3xl font-medium tracking-tight md:text-4xl">
                10 ways to make friends in a new city
              </h2>
              <p className="mt-4 max-w-2xl leading-7 text-[#77776b]">
                You don't need to follow every suggestion. Choose the
                activities that feel natural to you and build a routine
                around meeting people.
              </p>
            </div>

            <div className="divide-y divide-[#e8e5dc]">
              {tips.map((tip) => (
                <article
                  key={tip.number}
                  className="grid gap-4 py-8 md:grid-cols-[90px_1fr]"
                >
                  <span className="text-sm font-medium tracking-widest text-[#a49b7e]">
                    {tip.number}
                  </span>

                  <div>
                    <h3 className="text-xl font-medium tracking-tight">
                      {tip.title}
                    </h3>
                    <p className="mt-3 leading-8 text-[#77776b]">
                      {tip.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* FOOD CONNECTION */}
        <section className="bg-[#efeee7] px-6 py-20 md:px-10 md:py-24">
          <div className="mx-auto grid max-w-5xl gap-10 md:grid-cols-2 md:items-center">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b896f]">
                The power of shared meals
              </p>
              <h2 className="mt-4 text-3xl font-medium leading-tight tracking-tight md:text-4xl">
                Sometimes, a friendship begins with a seat at the table.
              </h2>
            </div>

            <div className="space-y-5 leading-8 text-[#6f7064]">
              <p>
                Meeting new people can feel easier when there's a shared
                experience bringing everyone together. Food offers exactly
                that. A meal gives people a reason to gather, conversations
                a natural starting point, and strangers an opportunity to
                become familiar faces.
              </p>
              <p>
                Whether it's a casual dinner, a potluck, or a small group
                meal, social dining can turn an ordinary evening into an
                opportunity to connect.
              </p>
              <Link
                href="/what-is-social-dining"
                className="inline-flex items-center gap-2 border-b border-[#85896b] pb-1 text-sm font-medium text-[#656d4c] transition hover:text-[#343c27]"
              >
                Discover what social dining means
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </section>

        {/* BYOBITE CTA */}
        <section className="px-6 py-20 md:px-10 md:py-28">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b896f]">
              Discover BYOBite
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-medium leading-tight tracking-tight md:text-5xl">
              Your new city is full of people you haven't met yet.
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-[#77776b]">
              BYOBite brings people together through shared food experiences.
              Join a Bite to meet others over a meal, or host your own and
              create a space for new connections.
            </p>

            <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/join-a-bite"
                className="rounded-full bg-[#737b58] px-8 py-4 text-sm font-medium text-white transition hover:bg-[#60694a]"
              >
                Join a Bite
              </Link>

              <Link
                href="/host-a-bite"
                className="rounded-full border border-[#d8d5ca] px-8 py-4 text-sm font-medium text-[#55564c] transition hover:bg-white"
              >
                Host a Bite
              </Link>
            </div>
          </div>
        </section>

        {/* RELATED ARTICLES */}
        <section className="border-t border-[#e8e5dc] px-6 py-16 md:px-10">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b896f]">
              Continue reading
            </p>

            <h2 className="mt-4 text-2xl font-medium tracking-tight md:text-3xl">
              More ways to connect
            </h2>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <Link
                href="/meet-new-people-through-food"
                className="group rounded-2xl border border-[#e8e5dc] p-6 transition hover:border-[#b8b69f] hover:bg-white"
              >
                <span className="text-xs uppercase tracking-wider text-[#96917b]">
                  Friendship
                </span>
                <h3 className="mt-3 text-lg font-medium group-hover:text-[#737b58]">
                  Meet New People Through Food
                </h3>
                <span className="mt-4 inline-block text-sm text-[#858477]">
                  Read article →
                </span>
              </Link>

              <Link
                href="/how-to-make-friends-as-an-adult"
                className="group rounded-2xl border border-[#e8e5dc] p-6 transition hover:border-[#b8b69f] hover:bg-white"
              >
                <span className="text-xs uppercase tracking-wider text-[#96917b]">
                  Lifestyle
                </span>
                <h3 className="mt-3 text-lg font-medium group-hover:text-[#737b58]">
                  How to Make Friends as an Adult
                </h3>
                <span className="mt-4 inline-block text-sm text-[#858477]">
                  Read article →
                </span>
              </Link>

              <Link
                href="/what-is-social-dining"
                className="group rounded-2xl border border-[#e8e5dc] p-6 transition hover:border-[#b8b69f] hover:bg-white"
              >
                <span className="text-xs uppercase tracking-wider text-[#96917b]">
                  Social Dining
                </span>
                <h3 className="mt-3 text-lg font-medium group-hover:text-[#737b58]">
                  What Is Social Dining?
                </h3>
                <span className="mt-4 inline-block text-sm text-[#858477]">
                  Read article →
                </span>
              </Link>

              <Link
                href="/what-is-a-potluck-party"
                className="group rounded-2xl border border-[#e8e5dc] p-6 transition hover:border-[#b8b69f] hover:bg-white"
              >
                <span className="text-xs uppercase tracking-wider text-[#96917b]">
                  Food & Hosting
                </span>
                <h3 className="mt-3 text-lg font-medium group-hover:text-[#737b58]">
                  What Is a Potluck Party?
                </h3>
                <span className="mt-4 inline-block text-sm text-[#858477]">
                  Read article →
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section className="border-t border-[#e8e5dc] px-6 py-20 md:px-10">
          <div className="mx-auto max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8b896f]">
              Common questions
            </p>

            <h2 className="mt-4 text-3xl font-medium tracking-tight">
              Frequently asked questions
            </h2>

            <div className="mt-9 divide-y divide-[#e8e5dc]">
              {faqs.map((faq) => (
                <details key={faq.question} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-5 text-base font-medium">
                    {faq.question}
                    <span className="text-xl font-light text-[#92917f] transition group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-4 max-w-2xl leading-8 text-[#77776b]">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="bg-[#737b58] px-6 py-16 text-center text-white md:px-10">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-medium tracking-tight md:text-4xl">
              Good food. New faces. Meaningful connections.
            </h2>
            <p className="mt-4 leading-7 text-white/80">
              Make your next meal an opportunity to meet someone new.
            </p>
            <Link
              href="/"
              className="mt-8 inline-flex rounded-full bg-[#faf9f6] px-8 py-4 text-sm font-medium text-[#555c40] transition hover:bg-white"
            >
              Explore BYOBite
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
