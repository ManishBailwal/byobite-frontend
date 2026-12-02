
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "How to Make Friends as an Adult: 10 Practical Ways | BYOBite",
  description:
    "Wondering how to make friends as an adult? Explore 10 practical ways to meet new people, build friendships, join social activities, and connect over shared meals.",
  alternates: {
    canonical: "https://bringyourownbite.com/how-to-make-friends-as-an-adult",
  },
  openGraph: {
    title: "How to Make Friends as an Adult | BYOBite",
    description:
      "Discover practical ways to meet new people, build meaningful friendships, and find opportunities to connect through shared experiences.",
    url: "https://bringyourownbite.com/how-to-make-friends-as-an-adult",
    siteName: "BYOBite",
    type: "article",
  },
};

const ways = [
  {
    number: "01",
    title: "Say Yes to More Social Opportunities",
    description:
      "Friendships often begin when you put yourself in situations where you can meet people. Accept invitations, attend local gatherings, explore community events, and try activities outside your usual routine.",
  },
  {
    number: "02",
    title: "Join Groups Based on Your Interests",
    description:
      "Look for activities that genuinely interest you, such as sports, photography, reading, hiking, cooking, or music. Shared interests make it easier to start conversations and give you something to connect over.",
  },
  {
    number: "03",
    title: "Meet People Through Food",
    description:
      "A shared meal can make meeting someone new feel more natural. Join a dinner gathering, try a food meetup, attend a potluck, or explore social dining experiences where people come together over food.",
  },
  {
    number: "04",
    title: "Explore Your Local Community",
    description:
      "Discover what is happening around you. Community events, local markets, workshops, cultural gatherings, and neighbourhood activities can introduce you to people who live nearby.",
  },
  {
    number: "05",
    title: "Reconnect With People You Already Know",
    description:
      "Sometimes new friendships can grow from existing connections. Reach out to former classmates, colleagues, acquaintances, or people you have not spoken to in a while.",
  },
  {
    number: "06",
    title: "Be the Person Who Makes Plans",
    description:
      "Instead of always waiting for invitations, suggest a coffee, a weekend brunch, a walk, or a casual dinner. Small invitations can create opportunities for relationships to grow.",
  },
  {
    number: "07",
    title: "Try Activities Outside Your Comfort Zone",
    description:
      "Attend a workshop, join a group activity, explore a new hobby, or participate in an event you have never tried before. New environments can introduce you to people you might not otherwise meet.",
  },
  {
    number: "08",
    title: "Start Conversations and Show Interest",
    description:
      "Ask open-ended questions, listen carefully, and look for common interests. You do not need a perfect opening line. Genuine curiosity is often enough to begin a conversation.",
  },
  {
    number: "09",
    title: "Stay Consistent",
    description:
      "Friendships usually develop over time. Attend activities regularly, follow up after meeting someone, and make an effort to stay in touch rather than expecting an immediate connection.",
  },
  {
    number: "10",
    title: "Be Yourself and Give It Time",
    description:
      "Not every new interaction will lead to friendship, and that is completely normal. Focus on meeting people, enjoying shared experiences, and allowing relationships to develop naturally.",
  },
];

const tips = [
  {
    title: "Take the first step",
    description:
      "Do not wait for the perfect opportunity. A simple introduction or invitation can be the beginning of a new friendship.",
  },
  {
    title: "Ask questions and listen",
    description:
      "Show genuine interest in other people's experiences, interests, and opinions. Good conversations involve listening as much as talking.",
  },
  {
    title: "Look for shared interests",
    description:
      "Common interests can give you a natural reason to spend time together, whether it is food, travel, sports, or creative activities.",
  },
  {
    title: "Follow up after meeting",
    description:
      "If you enjoyed talking to someone, send a friendly message or suggest meeting again. Small efforts help connections continue.",
  },
  {
    title: "Respect personal boundaries",
    description:
      "Friendships develop at different speeds. Give people space, respect their comfort levels, and let relationships grow naturally.",
  },
];

const faqs = [
  {
    question: "Is it difficult to make friends as an adult?",
    answer:
      "It can feel more challenging because adults often have busy schedules, work responsibilities, and established routines. However, friendships can develop at any age when you create opportunities to meet people and spend time together.",
  },
  {
    question: "How do I make friends as an adult if I am shy?",
    answer:
      "Start with smaller and more comfortable social settings. Join an activity you enjoy, attend a small gathering, or meet people through a shared interest. You do not have to be highly outgoing to build meaningful friendships.",
  },
  {
    question: "How can I make friends in a new city?",
    answer:
      "Explore local community events, interest-based groups, workshops, food gatherings, and social activities. Repeatedly participating in activities can help you become familiar with people and develop connections.",
  },
  {
    question: "How do I meet new people outside of work?",
    answer:
      "Try joining hobby groups, sports activities, volunteering opportunities, cultural events, food meetups, or community gatherings. These activities help you connect with people beyond your professional environment.",
  },
  {
    question: "Can food help people build friendships?",
    answer:
      "Yes. Sharing meals gives people a relaxed setting to talk, exchange stories, and discover common interests. Food gatherings can create opportunities for people to meet and get to know one another.",
  },
  {
    question: "How long does it take to build a friendship?",
    answer:
      "There is no fixed timeline. Some people connect quickly, while other friendships develop through repeated conversations and shared experiences. Consistency, mutual interest, and trust all play a role.",
  },
  {
    question: "What are some activities for meeting new friends?",
    answer:
      "You can try group dinners, brunches, potlucks, cooking classes, hiking groups, sports clubs, book clubs, volunteering, workshops, and local community events.",
  },
  {
    question: "How can BYOBite help me meet new people?",
    answer:
      "BYOBite brings people together through shared food experiences. You can discover and join a Bite or host your own gathering, creating opportunities to meet people and enjoy meals together.",
  },
];

export default function HowToMakeFriendsAsAnAdultPage() {
  return (
    <>
      <Header />

      <main className="bg-[#faf9f6] text-[#292820]">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-6 pb-16 pt-12 text-center ">
          <span className="mb-5 inline-block rounded-full bg-[#eeece4] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#827653]">
            People · Friendship · Community
          </span>

          <h1 className="mx-auto max-w-4xl text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
            How to Make Friends as an Adult
            <span className="mt-3 block text-[#9a8967]">
              Simple Ways to Meet New People and Build Meaningful Connections
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#77756d] sm:text-lg">
            Making friends as an adult can feel different from making friends
            when you were younger. But new connections are possible at any
            stage of life. Sometimes, all it takes is a shared interest, a
            new experience, or an invitation to spend time together.
          </p>
        </section>

        {/* Introduction */}
        <section className="mx-auto max-w-4xl px-6 pb-16">
          <div className="rounded-3xl bg-[#efede6] p-7 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
              Starting new connections
            </p>

            <h2 className="mt-4 text-2xl font-medium sm:text-3xl">
              Why Can Making Friends as an Adult Feel Different?
            </h2>

            <p className="mt-5 leading-8 text-[#69675f]">
              As we grow older, our daily routines often become more structured.
              Work, family responsibilities, personal commitments, and busy
              schedules can leave less time for spontaneous social interactions.
              Unlike school or college, adulthood does not always provide
              regular opportunities to meet the same people.
            </p>

            <p className="mt-4 leading-8 text-[#69675f]">
              Moving to a new city, changing jobs, or entering a different
              stage of life can also change your social circle. You may find
              yourself wanting to meet new people but not knowing where to
              begin.
            </p>

            <p className="mt-4 leading-8 text-[#69675f]">
              The good news is that making friends does not have an age limit.
              You can build new connections through hobbies, shared interests,
              community activities, and everyday experiences that bring people
              together.
            </p>
          </div>
        </section>

        {/* Ways to make friends */}
        <section className="mx-auto max-w-5xl px-6 py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
              Practical ideas
            </p>

            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
              10 Ways to Make Friends as an Adult
            </h2>

            <p className="mt-4 leading-8 text-[#77756d]">
              Building a social circle does not require changing your
              personality or becoming extremely outgoing. Start with small
              steps that help you meet people and create opportunities to
              spend time together.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {ways.map((item) => (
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

        {/* Making friends through food */}
        <section className="bg-[#efede6] px-6 py-20">
          <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
                A shared experience
              </p>

              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                Make New Friends Over a Shared Meal
              </h2>

              <p className="mt-5 leading-8 text-[#69675f]">
                Food creates a natural reason for people to come together.
                Whether it is a casual dinner, weekend brunch, potluck, or
                picnic, sharing a meal gives everyone something to enjoy
                and talk about.
              </p>

              <p className="mt-4 leading-8 text-[#69675f]">
                You can discover new cuisines, exchange recommendations,
                share stories, and get to know people outside your usual
                social circle. A relaxed dining experience can make
                introductions feel less formal.
              </p>

              <Link
                href="/meet-new-people-through-food"
                className="mt-7 inline-flex items-center rounded-full border border-[#a18e68] px-6 py-3 text-sm font-medium text-[#756344] transition hover:bg-white"
              >
                Meet New People Through Food
                <span className="ml-2">→</span>
              </Link>
            </div>

            <div className="rounded-3xl bg-[#ded8c9] p-8 sm:p-10">
              <h3 className="text-2xl font-medium">
                Start with something simple
              </h3>

              <ul className="mt-6 space-y-5">
                {[
                  "Join a group dinner or brunch.",
                  "Attend a local potluck gathering.",
                  "Explore a food meetup in your area.",
                  "Invite someone to share a meal.",
                  "Try a new cuisine with a group.",
                ].map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-7 text-[#69675f]">
                    <span className="text-[#9a8967]">✦</span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* Friendship tips */}
        <section className="mx-auto max-w-4xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
            Building stronger connections
          </p>

          <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
            How to Turn New Acquaintances Into Friendships
          </h2>

          <p className="mt-5 leading-8 text-[#77756d]">
            Meeting someone new is only the beginning. Friendships grow
            through shared experiences, mutual interest, trust, and consistent
            effort. Here are a few ways to help a new connection develop.
          </p>

          <div className="mt-9 space-y-6">
            {tips.map((tip, index) => (
              <article
                key={tip.title}
                className="flex gap-5 border-b border-[#e6e2d8] pb-6"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#efede6] text-sm font-semibold text-[#9a8967]">
                  {index + 1}
                </span>

                <div>
                  <h3 className="text-lg font-medium">{tip.title}</h3>
                  <p className="mt-2 text-sm leading-7 text-[#77756d]">
                    {tip.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* New city */}
        <section className="bg-[#efede6] px-6 py-20">
          <div className="mx-auto max-w-4xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
              Starting somewhere new
            </p>

            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
              How to Make Friends When You Move to a New City
            </h2>

            <p className="mt-5 leading-8 text-[#69675f]">
              Moving to a new city can be exciting, but building a social
              circle from scratch may take time. You might not know your
              neighbours, have colleagues outside work, or already have
              friends nearby.
            </p>

            <p className="mt-4 leading-8 text-[#69675f]">
              Start by exploring your surroundings. Visit local community
              spaces, attend events, join hobby groups, and discover
              activities that interest you. Repeated participation can help
              you become familiar with people and create opportunities to
              connect.
            </p>

            <p className="mt-4 leading-8 text-[#69675f]">
              Food gatherings can also be a useful starting point. A group
              dinner or casual brunch gives you a shared activity and a
              comfortable setting to meet people in your new city.
            </p>

            <Link
              href="/meet-new-people-through-food"
              className="mt-7 inline-flex items-center rounded-full bg-[#303126] px-6 py-3 text-sm font-medium text-white transition hover:bg-[#4a4b3e]"
            >
              Explore Food-Based Connections
              <span className="ml-2">→</span>
            </Link>
          </div>
        </section>

        {/* BYOBite CTA */}
        <section className="px-6 py-20">
          <div className="mx-auto max-w-5xl rounded-3xl bg-[#303126] px-7 py-14 text-center text-white sm:px-16 sm:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c4b58e]">
              Meet BYOBite
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-medium leading-tight sm:text-5xl">
              New Connections Can Start With a Shared Bite
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-[#d0d0c7]">
              BYOBite brings people together through shared food experiences.
              Discover a gathering, join a Bite, or host your own and invite
              others to share a meal. Meet people, explore food, and make
              room for new connections.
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
            Explore More Ways to Connect
          </h2>

          <p className="mt-4 leading-8 text-[#77756d]">
            Discover how shared meals and social dining can create
            opportunities to meet people and build connections.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <Link
              href="/meet-new-people-through-food"
              className="rounded-2xl border border-[#e9e6dd] bg-white p-6 transition hover:border-[#b8a783]"
            >
              <span className="text-xs uppercase tracking-widest text-[#9a8967]">
                Shared experiences
              </span>
              <h3 className="mt-3 text-lg font-medium">
                Meet New People Through Food
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#77756d]">
                Find out how shared meals can help you connect with others.
              </p>
            </Link>

            <Link
              href="/what-is-social-dining"
              className="rounded-2xl border border-[#e9e6dd] bg-white p-6 transition hover:border-[#b8a783]"
            >
              <span className="text-xs uppercase tracking-widest text-[#9a8967]">
                Social dining
              </span>
              <h3 className="mt-3 text-lg font-medium">
                What Is Social Dining?
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#77756d]">
                Understand the idea behind connecting with people over food.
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
                Discover how potluck gatherings bring people together.
              </p>
            </Link>

            <Link
              href="/operations"
              className="rounded-2xl border border-[#e9e6dd] bg-white p-6 transition hover:border-[#b8a783]"
            >
              <span className="text-xs uppercase tracking-widest text-[#9a8967]">
                BYOBite locations
              </span>
              <h3 className="mt-3 text-lg font-medium">
                Explore BYOBite Locations
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#77756d]">
                Explore the countries and cities BYOBite aims to reach.
              </p>
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="mx-auto max-w-4xl px-6 pb-24">
          <h2 className="text-3xl font-medium sm:text-4xl">
            Frequently Asked Questions About Making Friends as an Adult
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
