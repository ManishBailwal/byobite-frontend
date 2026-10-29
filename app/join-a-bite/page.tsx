"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Coffee,
  MapPin,
  Trees,
  Users,
  Utensils,
  Sparkles,
  CalendarDays,
  CheckCircle2,
} from "lucide-react";

import { COLORS } from "@/lib/colors";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import UpcomingBitesSection from "@/components/upcoming-bites/UpcomingBitesSection";

const meetupSpotIdeas = [
  {
    id: "dehradun-parks",
    city: "Dehradun",
    title: "Parks & picnic areas",
    description:
      "A relaxed outdoor setting for picnic blankets, homemade snacks, and casual introductions.",
    icon: Trees,
    mapsQuery: "public parks and picnic areas in Dehradun Uttarakhand",
    tag: "Outdoor",
  },
  {
    id: "dehradun-cafes",
    city: "Dehradun",
    title: "Cafés with group seating",
    description:
      "A comfortable option for smaller coffee meetups. Check the café's outside-food policy before planning a BYO gathering.",
    icon: Coffee,
    mapsQuery: "cafes with group seating in Dehradun Uttarakhand",
    tag: "Café",
  },
  {
    id: "dehradun-community",
    city: "Dehradun",
    title: "Community & event spaces",
    description:
      "Consider a bookable community room or event space when you need seating, shelter, or a larger group setup.",
    icon: Users,
    mapsQuery: "community halls and small event spaces in Dehradun Uttarakhand",
    tag: "Group space",
  },
  {
    id: "rishikesh-outdoor",
    city: "Rishikesh",
    title: "Parks & outdoor spaces",
    description:
      "Look for accessible outdoor areas suited to a small gathering, and confirm local rules before bringing food.",
    icon: Trees,
    mapsQuery: "public parks and picnic areas in Rishikesh Uttarakhand",
    tag: "Outdoor",
  },
  {
    id: "rishikesh-cafes",
    city: "Rishikesh",
    title: "Cafés for conversations",
    description:
      "A good format for a small social meetup. Ask the venue whether outside food is allowed or if everyone should order there.",
    icon: Coffee,
    mapsQuery: "cafes with group seating in Rishikesh Uttarakhand",
    tag: "Café",
  },
  {
    id: "rishikesh-event",
    city: "Rishikesh",
    title: "Bookable group spaces",
    description:
      "Explore private or bookable spaces for a more planned potluck or food-sharing session.",
    icon: Users,
    mapsQuery: "small event spaces and community halls in Rishikesh Uttarakhand",
    tag: "Group space",
  },
  {
    id: "haridwar-parks",
    city: "Haridwar",
    title: "Parks & picnic areas",
    description:
      "Explore green spaces for a casual daytime meetup, subject to access and picnic rules.",
    icon: Trees,
    mapsQuery: "public parks and picnic areas in Haridwar Uttarakhand",
    tag: "Outdoor",
  },
  {
    id: "haridwar-cafes",
    city: "Haridwar",
    title: "Cafés with shared seating",
    description:
      "Useful for smaller groups who want a convenient meeting point. Confirm group size and outside-food rules first.",
    icon: Coffee,
    mapsQuery: "cafes with group seating in Haridwar Uttarakhand",
    tag: "Café",
  },
  {
    id: "haridwar-community",
    city: "Haridwar",
    title: "Community & event spaces",
    description:
      "A practical option for larger gatherings when a private, bookable venue is more suitable.",
    icon: Users,
    mapsQuery: "community halls and small event spaces in Haridwar Uttarakhand",
    tag: "Group space",
  },
];

function getMapsSearchUrl(query: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

export default function BitesPage() {
  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: COLORS.background, color: COLORS.text }}
    >
      <Header />

      {/* Hero */}
      <section className="mx-auto max-w-[1440px] px-5 pb-10 pt-10 sm:px-8 sm:pt-16 lg:px-12">
        <div className="grid items-center gap-10 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
          <div>
            <div
              className="mb-5 inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{ backgroundColor: COLORS.primaryLight, color: COLORS.primary }}
            >
              <Sparkles size={14} />
              Good food brings us together
            </div>

            <h1 className="max-w-2xl text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Bring your food.
              <br />
              Find your <span style={{ color: COLORS.primary }}>people.</span>
            </h1>

            <p className="mt-5 max-w-xl text-base leading-7 sm:text-lg sm:leading-8" style={{ color: COLORS.textSecondary }}>
              Join a relaxed gathering, share the food you love, and meet people who could become friends. Or host a Bite and bring your own community together.
            </p>

            <div className="mt-7 flex flex-wrap gap-4 text-sm">
              <span className="flex items-center gap-2"><Users size={17} color={COLORS.primary} />Meet new people</span>
              <span className="flex items-center gap-2"><Utensils size={17} color={COLORS.secondary} />Bring your own food</span>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#upcoming-bites"
                className="inline-flex items-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-opacity hover:opacity-85"
                style={{ backgroundColor: COLORS.primary, color: COLORS.textInverse, boxShadow: `0 8px 20px ${COLORS.shadow}` }}
              >
                Find a Bite <ArrowRight size={17} />
              </a>
              <Link
                href="/host-a-bite"
                className="inline-flex items-center gap-2 rounded-xl border px-5 py-3.5 text-sm font-semibold transition-opacity hover:opacity-80"
                style={{ borderColor: COLORS.border, color: COLORS.text }}
              >
                Host a Bite
              </Link>
            </div>
          </div>

          <div className="relative min-h-[300px] overflow-hidden rounded-[2rem] sm:min-h-[380px]" style={{ backgroundColor: COLORS.surfaceSecondary }}>
            <Image
              src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1200&q=85"
              alt="Friends gathering around a table and sharing a meal"
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 45vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
              <p className="text-sm font-medium text-white/80">Your seat at the table is waiting</p>
              <h2 className="mt-2 max-w-sm text-2xl font-semibold leading-snug text-white sm:text-3xl">Good food. New faces. Real connections.</h2>
            </div>
          </div>
        </div>
      </section>

      {/* 1. Upcoming Bites — primary section */}
     <UpcomingBitesSection/>

     

      {/* 3. Popular Meetup Spots — supporting section */}
      <section id="meetup-spots" className="mx-auto max-w-[1440px] scroll-mt-24 px-5 py-12 sm:px-8 lg:px-12 lg:py-16">
        <div className="max-w-3xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em]" style={{ color: COLORS.secondary }}>Choose your setting</p>
          <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Popular Meetup Spots</h2>
          <p className="mt-3 text-sm leading-6 sm:text-base" style={{ color: COLORS.textSecondary }}>
            Start with the kind of place that suits your Bite. These links help you discover options on Google Maps; they are search suggestions, not verified venue listings.
          </p>
        </div>

        <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {meetupSpotIdeas.map((spot) => {
            const Icon = spot.icon;
            return (
              <article key={spot.id} className="flex h-full flex-col rounded-2xl border p-5 sm:p-6" style={{ backgroundColor: COLORS.surface, borderColor: COLORS.border }}>
                <div className="flex items-start justify-between gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl" style={{ backgroundColor: COLORS.primaryLight, color: COLORS.primary }}><Icon size={23} /></div>
                  <span className="rounded-full px-3 py-1.5 text-xs font-semibold" style={{ backgroundColor: COLORS.surfaceSecondary, color: COLORS.primary }}>{spot.tag}</span>
                </div>
                <p className="mt-5 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.12em]" style={{ color: COLORS.secondary }}><MapPin size={13} />{spot.city}, Uttarakhand</p>
                <h3 className="mt-2 text-lg font-semibold leading-snug">{spot.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6" style={{ color: COLORS.textSecondary }}>{spot.description}</p>
                <a href={getMapsSearchUrl(spot.mapsQuery)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex items-center justify-center gap-2 rounded-xl border px-4 py-3 text-sm font-semibold transition-opacity hover:opacity-80" style={{ borderColor: COLORS.border, color: COLORS.primary }}>
                  Find options on Maps <ArrowRight size={16} />
                </a>
              </article>
            );
          })}
        </div>

        <div className="mt-6 flex items-start gap-3 rounded-2xl border p-4" style={{ backgroundColor: COLORS.surfaceSecondary, borderColor: COLORS.border }}>
          <CheckCircle2 size={19} className="mt-0.5 shrink-0" color={COLORS.primary} />
          <p className="text-xs leading-5 sm:text-sm" style={{ color: COLORS.textSecondary }}>
            <strong style={{ color: COLORS.text }}>Before you plan a Bite:</strong> confirm opening hours, group-size limits, booking requirements, and whether outside food or meetups are allowed. Public parks, cafés, and tourist locations may have different rules.
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
