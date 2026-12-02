
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";



const ways = [
  {
    number: "01",
    title: "Join a Shared Meal",
    description:
      "One of the easiest ways to meet new people is to sit down for a meal together. Shared dining creates a relaxed setting where conversations can happen naturally, without the pressure of a formal introduction.",
  },
  {
    number: "02",
    title: "Explore Local Food Gatherings",
    description:
      "Look for community meals, food meetups, potlucks, and casual dining gatherings in your area. These experiences bring together people who enjoy discovering food and connecting with others.",
  },
  {
    number: "03",
    title: "Try Different Cuisines Together",
    description:
      "Exploring new restaurants and cuisines with others can be a great conversation starter. You can exchange recommendations, discover new flavours, and learn about different food traditions.",
  },
  {
    number: "04",
    title: "Host Your Own Food Gathering",
    description:
      "You do not always have to wait for an invitation. Organise a casual dinner, brunch, picnic, or shared meal and invite people who would enjoy meeting others.",
  },
  {
    number: "05",
    title: "Bring People Together Through Food",
    description:
      "Food is something people from different backgrounds can enjoy together. Sharing a homemade dish, a favourite recipe, or a local speciality can help create a sense of familiarity and belonging.",
  },
  {
    number: "06",
    title: "Be Open to New Conversations",
    description:
      "Meeting people is not only about finding the right event. Ask questions, listen to others, share your experiences, and give conversations room to develop naturally.",
  },
];

const faqs = [
  {
    question: "How can I meet new people through food?",
    answer:
      "You can meet new people by joining shared meals, food meetups, potlucks, dinner gatherings, cooking events, and community dining experiences. These settings give people a common activity and an easy way to start conversations.",
  },
  {
    question: "Can sharing meals help you make friends?",
    answer:
      "Yes. Sharing a meal creates time and space for people to talk, exchange stories, and discover common interests. Regular shared experiences can help turn new acquaintances into friendships.",
  },
  {
    question: "What are social dining experiences?",
    answer:
      "Social dining experiences are gatherings where people come together to enjoy food and connect with others. They can include hosted dinners, communal meals, food meetups, and casual group dining.",
  },
  {
    question: "How do I meet people if I am new to a city?",
    answer:
      "Start by exploring local community activities, food events, shared dining experiences, and interest-based gatherings. Choose welcoming settings where you can meet people with similar interests.",
  },
  {
    question: "Do I need to know someone before joining a shared meal?",
    answer:
      "Not necessarily. Some shared dining gatherings are designed to bring people together even if they have never met before. Check the event details, host information, and participation guidelines before attending.",
  },
  {
    question: "How does BYOBite help people connect?",
    answer:
      "BYOBite is built around shared food experiences. People can discover and join a Bite or host their own gathering, creating opportunities to meet others and connect over food.",
  },
];

export default function MeetNewPeopleThroughFoodPage() {
  return (
    <>
      <Header />

      <main className="bg-[#faf9f6] text-[#292820]">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-6 pb-16 pt-24 text-center sm:pt-32">
          <span className="mb-5 inline-block rounded-full bg-[#eeece4] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#827653]">
            Food · People · Connection
          </span>

          <h1 className="mx-auto max-w-4xl text-4xl font-medium leading-tight tracking-tight sm:text-6xl">
            Meet New People Through Food
            <span className="mt-3 block text-[#9a8967]">
              Because Great Connections Can Start Around a Table
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#77756d] sm:text-lg">
            Meeting new people does not always require a big event or a
            complicated introduction. Sometimes, all it takes is a shared
            meal, an interesting conversation, and a table with room for
            someone new.
          </p>
        </section>

        {/* Introduction */}
        <section className="mx-auto max-w-4xl px-6 pb-16">
          <div className="rounded-3xl bg-[#efede6] p-7 sm:p-12">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
              The idea behind shared meals
            </p>

            <h2 className="mt-4 text-2xl font-medium sm:text-3xl">
              Why Is Food Such a Good Way to Connect With People?
            </h2>

            <p className="mt-5 leading-8 text-[#69675f]">
              Food has a natural way of bringing people together. Whether
              it is a homemade dinner, a weekend brunch, a picnic, or a
              casual meal at a local restaurant, eating together creates
              an opportunity to slow down and spend time with others.
            </p>

            <p className="mt-4 leading-8 text-[#69675f]">
              A shared meal gives everyone something in common. People can
              talk about what they are eating, exchange recommendations,
              share stories, and discover interests beyond the food itself.
              It makes social interaction feel more natural and less
              structured.
            </p>

            <p className="mt-4 leading-8 text-[#69675f]">
              That is what makes food-based gatherings a meaningful way to
              meet people, especially when you are looking to expand your
              social circle or experience your community differently.
            </p>
          </div>
        </section>

        {/* Ways to meet people */}
        <section className="mx-auto max-w-5xl px-6 py-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
              Make the first connection
            </p>

            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
              6 Ways to Meet New People Through Food
            </h2>

            <p className="mt-4 leading-8 text-[#77756d]">
              You do not need to be an expert cook or a social butterfly
              to connect with others. Start with simple food experiences
              that make it easier to spend time together.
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

                <h3 className="mt-4 text-xl font-medium">
                  {item.title}
                </h3>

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
                More than just a meal
              </p>

              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                The Benefits of Making Connections Over Food
              </h2>

              <p className="mt-4 leading-8 text-[#77756d]">
                Shared dining can turn an ordinary meal into an opportunity
                to connect. Here are a few reasons people enjoy meeting
                through food.
              </p>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {[
                {
                  title: "Natural Conversations",
                  description:
                    "Food gives people an easy topic to start talking about and helps conversations develop naturally.",
                },
                {
                  title: "Discover New Perspectives",
                  description:
                    "Meeting people from different backgrounds can introduce you to new traditions, experiences, and ideas.",
                },
                {
                  title: "Shared Interests",
                  description:
                    "A love of cooking, trying new restaurants, or discovering cuisines can be the beginning of a connection.",
                },
                {
                  title: "A Sense of Belonging",
                  description:
                    "Being welcomed at a shared table can make social gatherings feel more comfortable and inclusive.",
                },
                {
                  title: "New Food Experiences",
                  description:
                    "Discover dishes, recipes, and local favourites that you might not have tried on your own.",
                },
                {
                  title: "Opportunities for Friendship",
                  description:
                    "Repeated gatherings and shared experiences can help people build friendships over time.",
                },
              ].map((item) => (
                <article
                  key={item.title}
                  className="rounded-2xl bg-white p-6"
                >
                  <h3 className="text-lg font-medium">{item.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-[#77756d]">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Practical tips */}
        <section className="mx-auto max-w-4xl px-6 py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
            A few simple tips
          </p>

          <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
            How to Feel More Comfortable Meeting People at a Meal
          </h2>

          <p className="mt-5 leading-8 text-[#77756d]">
            Meeting unfamiliar people can feel a little awkward at first.
            You do not need to force conversations or make a perfect first
            impression. A few simple habits can make shared dining more
            enjoyable.
          </p>

          <ul className="mt-8 space-y-5">
            {[
              [
                "Choose a gathering that interests you",
                "A food experience you genuinely enjoy gives you something to look forward to.",
              ],
              [
                "Ask open-ended questions",
                "Ask about favourite dishes, travel experiences, recipes, or local food recommendations.",
              ],
              [
                "Be curious about others",
                "Listen to different perspectives and give everyone a chance to participate.",
              ],
              [
                "Do not put pressure on yourself",
                "Not every conversation needs to become a friendship. Enjoy the experience and let connections develop naturally.",
              ],
              [
                "Keep safety in mind",
                "For a first meeting, consider a public venue, review the gathering details, and let someone you trust know your plans.",
              ],
            ].map(([title, description]) => (
              <li key={title} className="border-b border-[#e6e2d8] pb-5">
                <h3 className="text-lg font-medium">{title}</h3>
                <p className="mt-2 text-sm leading-7 text-[#77756d]">
                  {description}
                </p>
              </li>
            ))}
          </ul>
        </section>

        {/* BYOBite */}
        <section className="px-6 pb-20">
          <div className="mx-auto max-w-5xl rounded-3xl bg-[#303126] px-7 py-14 text-center text-white sm:px-16 sm:py-20">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#c4b58e]">
              Meet BYOBite
            </p>

            <h2 className="mx-auto mt-4 max-w-2xl text-3xl font-medium leading-tight sm:text-5xl">
              Discover Places. Meet People. Share a Bite.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-8 text-[#d0d0c7]">
              BYOBite makes it easier to discover shared food experiences
              and connect with people. Join a Bite to be part of a gathering,
              or host a Bite and bring people together around a meal.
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

        {/* Related reading */}
        <section className="mx-auto max-w-4xl px-6 pb-20">
          <h2 className="text-2xl font-medium sm:text-3xl">
            Explore More About Food and Social Connections
          </h2>

          <p className="mt-4 leading-8 text-[#77756d]">
            Discover more ways food can create opportunities to connect
            with others.
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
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
                Learn how shared meals work and how to organise a potluck.
              </p>
            </Link>

            <Link
              href="/what-is-social-dining"
              className="rounded-2xl border border-[#e9e6dd] bg-white p-6 transition hover:border-[#b8a783]"
            >
              <span className="text-xs uppercase tracking-widest text-[#9a8967]">
                Coming next
              </span>
              <h3 className="mt-3 text-lg font-medium">
                What Is Social Dining?
              </h3>
              <p className="mt-2 text-sm leading-7 text-[#77756d]">
                Explore the idea of connecting with people through shared dining.
              </p>
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="mx-auto max-w-4xl px-6 pb-24">
          <h2 className="text-3xl font-medium sm:text-4xl">
            Frequently Asked Questions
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
