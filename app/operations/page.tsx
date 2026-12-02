
import type { Metadata } from "next";
import Link from "next/link";
import { MapPin } from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: "BYOBite Locations | Countries & Cities We Aim to Reach",
  description:
    "Explore BYOBite's target countries and cities. Discover our plans to bring people together through shared meals, food meetups, and social dining experiences.",
  alternates: {
    canonical: "https://bringyourownbite.com/operations",
  },
  openGraph: {
    title: "BYOBite Locations | Our Global Expansion",
    description:
      "Explore the countries and cities where BYOBite plans to bring people together through food and shared dining experiences.",
    url: "https://bringyourownbite.com/operations",
    siteName: "BYOBite",
    type: "website",
  },
};

const operations = [
  {
    country: "India",
    flag: "🇮🇳",
    status: "Target market",
    cities: [
      "Delhi",
      "Mumbai",
      "Bengaluru",
      "Hyderabad",
      "Pune",
      "Chennai",
      "Kolkata",
      "Ahmedabad",
      "Jaipur",
      "Dehradun",
      "Lucknow",
      "Chandigarh",
      "Indore",
      "Bhopal",
      "Kochi",
      "Kozhikode",
      "Surat",
      "Nagpur",
      "Gurugram",
      "Noida",
    ],
  },
  {
    country: "United States",
    flag: "🇺🇸",
    status: "Target market",
    cities: [
      "New York City",
      "Los Angeles",
      "Chicago",
      "San Francisco",
      "Austin",
      "Seattle",
      "Boston",
      "Miami",
      "San Diego",
      "Washington, D.C.",
      "Houston",
      "Dallas",
      "San Jose",
      "Atlanta",
      "Denver",
      "Philadelphia",
      "Phoenix",
      "Portland",
      "Las Vegas",
      "Nashville",
    ],
  },
  {
    country: "United Kingdom",
    flag: "🇬🇧",
    status: "Target market",
    cities: [
      "London",
      "Manchester",
      "Birmingham",
      "Edinburgh",
      "Glasgow",
      "Bristol",
      "Leeds",
      "Liverpool",
      "Oxford",
      "Cambridge",
    ],
  },
  {
    country: "Canada",
    flag: "🇨🇦",
    status: "Target market",
    cities: [
      "Toronto",
      "Vancouver",
      "Montreal",
      "Calgary",
      "Ottawa",
      "Edmonton",
      "Winnipeg",
      "Quebec City",
      "Halifax",
      "Victoria",
    ],
  },
  {
    country: "Australia",
    flag: "🇦🇺",
    status: "Target market",
    cities: [
      "Sydney",
      "Melbourne",
      "Brisbane",
      "Perth",
      "Adelaide",
      "Canberra",
      "Gold Coast",
      "Newcastle",
      "Hobart",
      "Darwin",
    ],
  },
  {
    country: "Germany",
    flag: "🇩🇪",
    status: "Target market",
    cities: [
      "Berlin",
      "Munich",
      "Hamburg",
      "Frankfurt",
      "Cologne",
      "Düsseldorf",
      "Stuttgart",
      "Leipzig",
      "Dresden",
      "Heidelberg",
    ],
  },
  {
    country: "France",
    flag: "🇫🇷",
    status: "Target market",
    cities: [
      "Paris",
      "Lyon",
      "Marseille",
      "Toulouse",
      "Nice",
      "Bordeaux",
      "Lille",
      "Nantes",
      "Strasbourg",
      "Montpellier",
    ],
  },
  {
    country: "Netherlands",
    flag: "🇳🇱",
    status: "Target market",
    cities: [
      "Amsterdam",
      "Rotterdam",
      "The Hague",
      "Utrecht",
      "Eindhoven",
      "Groningen",
      "Maastricht",
      "Leiden",
      "Delft",
      "Haarlem",
    ],
  },
  {
    country: "Singapore",
    flag: "🇸🇬",
    status: "Target market",
    cities: [
      "Singapore",
      "Jurong East",
      "Tampines",
      "Woodlands",
      "Punggol",
      "Bedok",
      "Ang Mo Kio",
      "Queenstown",
      "Clementi",
      "Toa Payoh",
    ],
  },
  {
    country: "United Arab Emirates",
    flag: "🇦🇪",
    status: "Target market",
    cities: [
      "Dubai",
      "Abu Dhabi",
      "Sharjah",
      "Ajman",
      "Al Ain",
      "Ras Al Khaimah",
      "Fujairah",
      "Umm Al Quwain",
      "Khor Fakkan",
      "Dibba Al-Fujairah",
    ],
  },
];

const faqs = [
  {
    question: "Which countries does BYOBite plan to expand to?",
    answer:
      "BYOBite's expansion roadmap includes India, the United States, the United Kingdom, Canada, Australia, Germany, France, the Netherlands, Singapore, and the United Arab Emirates.",
  },
  {
    question: "Is BYOBite currently available in all listed cities?",
    answer:
      "The cities listed on this page are part of our target markets and expansion roadmap. They do not necessarily represent active BYOBite service locations.",
  },
  {
    question: "How can I find out when BYOBite launches in my city?",
    answer:
      "Follow BYOBite on social media or contact our team for announcements about upcoming locations and expansion plans.",
  },
  {
    question: "What can I do on BYOBite?",
    answer:
      "BYOBite is designed to help people discover shared dining experiences, join a Bite hosted by someone else, or host their own Bite and meet new people through food.",
  },
];

export default function OperationsPage() {
  return (
    <main className="min-h-screen bg-white text-[#25251f]">
      <Header />

      <div className="mx-auto max-w-5xl px-6 py-12">
        {/* Introduction */}
        <section className="max-w-3xl">
          <p className="text-sm font-medium text-[#9b8158]">
            BYOBite Global Locations
          </p>

          <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
            Explore BYOBite Locations Around the World
          </h1>

          <p className="mt-6 text-base leading-8 text-gray-600">
            BYOBite is a social dining platform designed to help
            people meet, connect, and share food experiences.
            Through hosted meals, local food meetups, and shared
            dining experiences, we aim to make it easier to build
            meaningful connections with people in your city.
          </p>

          <p className="mt-3 text-base leading-8 text-gray-600">
            Our expansion roadmap currently includes 10 countries
            across Asia, North America, Europe, and the Middle East.
            Explore our target countries and the cities we are
            considering for future expansion.
          </p>

          <p className="mt-3 text-sm leading-7 text-gray-500">
            These are planned target markets, not confirmed active
            service locations. City availability will be announced
            as BYOBite expands.
          </p>
        </section>

        {/* Countries and Cities */}
        <section className="mt-16">
          <div className="flex items-center gap-2 border-b border-gray-200 pb-4">
            <MapPin size={18} className="text-[#9b8158]" />

            <h2 className="text-xl font-semibold">
              Countries & City Availability
            </h2>
          </div>

          <div className="divide-y divide-gray-200">
            {operations.map((item) => (
              <div
                key={item.country}
                className="flex flex-col gap-3 py-6 sm:flex-row sm:items-start sm:justify-between sm:gap-6"
              >
                {/* Country and Cities */}
                <div className="flex min-w-0 flex-1 items-start gap-3">
                  <span className="shrink-0 text-2xl">
                    {item.flag}
                  </span>

                  <div className="min-w-0 flex-1">
                    <h3 className="font-semibold">
                      {item.country}
                    </h3>

                    <ul className="mt-2 flex flex-wrap gap-x-2 text-sm leading-7 text-gray-500">
                      {item.cities.map((city, index) => (
                        <li key={city}>
                          {city}
                          {index !== item.cities.length - 1 && ","}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Consistent Status Container */}
                <span className="flex w-32 shrink-0 items-center justify-center rounded-full bg-[#f4f1eb] px-3 py-1 text-xs font-medium text-[#8b7552]">
                  {item.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Expansion */}
        <section className="mt-14 border-t border-gray-200 pt-8">
          <h2 className="text-xl font-semibold">
            Expanding to More Cities
          </h2>

          <p className="mt-3 max-w-3xl text-sm leading-7 text-gray-600">
            Our geographical reach will continue to grow. We will
            update this page as new cities become available for
            hosting and joining Bites. Follow BYOBite for
            announcements about new locations.
          </p>
        </section>

        {/* Discover BYOBite */}
        <section className="mt-14 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-semibold">
            Discover Food Experiences with BYOBite
          </h2>

          <p className="mt-4 max-w-3xl text-base leading-8 text-gray-600">
            BYOBite aims to make social dining more accessible by
            helping people discover shared meals and connect with
            others. Whether you want to join someone else's meal
            or host your own gathering, BYOBite is built around
            bringing people together through food.
          </p>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              href="/how-it-works"
              className="font-medium text-[#9b8158] hover:underline"
            >
              Learn how BYOBite works →
            </Link>

            <Link
              href="/about"
              className="font-medium text-[#9b8158] hover:underline"
            >
              About BYOBite →
            </Link>

            <Link
              href="/contact"
              className="font-medium text-[#9b8158] hover:underline"
            >
              Contact us →
            </Link>
          </div>
        </section>

        {/* FAQs */}
        <section className="mt-14 border-t border-gray-200 pt-8">
          <h2 className="text-2xl font-semibold">
            Frequently Asked Questions About BYOBite Locations
          </h2>

          <div className="mt-6 divide-y divide-gray-200">
            {faqs.map((faq) => (
              <div key={faq.question} className="py-5">
                <h3 className="font-semibold">
                  {faq.question}
                </h3>

                <p className="mt-2 text-sm leading-7 text-gray-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Contact */}
        <div className="mt-14 border-t border-gray-200 pt-6">
          <p className="text-sm text-gray-500">
            Have a question about BYOBite availability in your city?{" "}
            <Link
              href="/contact"
              className="font-medium text-[#9b8158] hover:underline"
            >
              Contact us
            </Link>
            .
          </p>
        </div>
      </div>

      <Footer />
    </main>
  );
}
