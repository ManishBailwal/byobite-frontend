
import type { Metadata } from "next";
import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "BYOBite Blog | Food, Friendship & Social Dining",
  description:
    "Explore the BYOBite blog for ideas about social dining, meeting new people, making friends, and sharing memorable food experiences.",
  alternates: {
    canonical: "https://bringyourownbite.com/blog",
  },
  openGraph: {
    title: "BYOBite Blog | Food, Friendship & Social Dining",
    description:
      "Discover articles, inspiration, and practical guides about food, social dining, friendship, and connecting with people.",
    url: "https://bringyourownbite.com/blog",
    siteName: "BYOBite",
    type: "website",
  },
};

const articles = [
  {
    category: "Food & Gatherings",
    readTime: "6 min read",
    title: "What Is a Potluck Party?",
    description:
      "Discover what a potluck party means, how it works, what food to bring, and how to organise a memorable shared meal.",
    href: "/what-is-a-potluck-party",
    number: "01",
    featured: false,
  },
  {
    category: "Social Connections",
    readTime: "7 min read",
    title: "Meet New People Through Food",
    description:
      "Explore how shared meals, food gatherings, and dining experiences can help you meet new people and build meaningful connections.",
    href: "/meet-new-people-through-food",
    number: "02",
    featured: true,
  },
  {
    category: "Social Dining",
    readTime: "7 min read",
    title: "What Is Social Dining?",
    description:
      "Understand the meaning of social dining, explore different shared dining experiences, and discover why people enjoy eating together.",
    href: "/what-is-social-dining",
    number: "03",
    featured: false,
  },
  {
    category: "Friendship & Lifestyle",
    readTime: "8 min read",
    title: "How to Make Friends as an Adult",
    description:
      "Looking to expand your social circle? Discover practical ways to meet people, develop friendships, and find new social experiences.",
    href: "/how-to-make-friends-as-an-adult",
    number: "04",
    featured: false,
  },
  {
  category: "Friendship & Connection",
  readTime: "8 min read",
  title: "How to Make Friends in a New City",
  description:
    "New to a city? Discover practical ways to meet new people, build meaningful friendships, and create a social life in a new place.",
  href: "/how-to-make-friends-in-a-new-city",
  number: "05",
  featured: false,
},
];

const categories = [
  "Food & Gatherings",
  "Social Dining",
  "Friendship & Lifestyle",
  "Social Connections",
];

export default function BlogPage() {
  return (
    <>
      <Header />

      <main className="bg-[#faf9f6] text-[#292820]">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-6 pb-4 pt-12 text-center ">
          <span className="mb-5 inline-block rounded-full bg-[#eeece4] px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-[#827653]">
            The BYOBite Journal
          </span>

          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-[#77756d] sm:text-lg">
            Explore ideas, stories, and guides about food, friendship,
            social dining, and the experiences that bring people together.
            Because sometimes, the best connections begin around a table.
          </p>
        </section>

      

        {/* Articles */}
        <section className="mx-auto max-w-6xl px-6 py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
                Explore the journal
              </p>

              <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
                Latest Articles & Guides
              </h2>

              <p className="mt-4 max-w-xl leading-8 text-[#77756d]">
                A collection of ideas to help you explore food, discover
                new experiences, and connect with people.
              </p>
            </div>

            <span className="text-sm text-[#8b887e]">
              {articles.length} articles
            </span>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {articles.map((article) => (
              <article
                key={article.href}
                className="group flex flex-col rounded-2xl border border-[#e9e6dd] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#c8b994] hover:shadow-lg hover:shadow-[#292820]/5 sm:p-9"
              >
                <div className="flex items-center justify-between gap-3">
                  <span className="rounded-full bg-[#f1efe8] px-3 py-1.5 text-xs font-medium text-[#827653]">
                    {article.category}
                  </span>

                  <span className="text-xs text-[#aaa69b]">
                    {article.readTime}
                  </span>
                </div>

                <span className="mt-8 text-sm font-semibold tracking-widest text-[#b1a17e]">
                  ARTICLE {article.number}
                </span>

                <h3 className="mt-4 text-2xl font-medium leading-snug">
                  {article.title}
                </h3>

                <p className="mt-4 flex-1 text-sm leading-7 text-[#77756d]">
                  {article.description}
                </p>

                <Link
                  href={article.href}
                  className="mt-8 inline-flex w-fit items-center text-sm font-semibold text-[#80704e] transition group-hover:text-[#a18e68]"
                >
                  Read Article
                  <span className="ml-2 transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </article>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="bg-[#efede6] px-6 py-20">
          <div className="mx-auto max-w-5xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9a8967]">
              Explore by interest
            </p>

            <h2 className="mt-3 text-3xl font-medium sm:text-4xl">
              Discover What Interests You
            </h2>

            <p className="mx-auto mt-4 max-w-2xl leading-8 text-[#77756d]">
              From shared meals to meaningful friendships, explore topics
              that inspire you to experience food and community differently.
            </p>

            <div className="mt-9 flex flex-wrap justify-center gap-3">
              {categories.map((category) => (
                <span
                  key={category}
                  className="rounded-full border border-[#d9d3c5] bg-white px-5 py-3 text-sm text-[#716b5d]"
                >
                  {category}
                </span>
              ))}
            </div>
          </div>
        </section>

      
      </main>

      <Footer />
    </>
  );
}
