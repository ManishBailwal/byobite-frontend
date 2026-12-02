
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Heart,
  Users,
  Sparkles,
  UtensilsCrossed,
  CalendarPlus,
  Leaf,
  HandHeart,
  MessageCircleHeart,
} from "lucide-react";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { COLORS } from "@/lib/colors";

const experiences = [
  {
    number: "01",
    icon: Users,
    title: "Join a Bite",
    subtitle: "Meet strangers. Leave as friends.",
    description:
      "Step outside your usual circle, discover upcoming social gatherings, and share a meal with people you haven't met yet.",
    href: "/bites",
    linkText: "Find your people",
  },
  {
    number: "02",
    icon: CalendarPlus,
    title: "Host a Bite",
    subtitle: "Your idea. Your people. Your gathering.",
    description:
      "Have an idea for a picnic, potluck, or casual get-together? Create your own Bite, choose a suitable public spot, and invite others to join.",
    href: "/host-a-bite",
    linkText: "Create a gathering",
  },
];

const values = [
  {
    icon: Heart,
    title: "Connection comes first",
    description:
      "We believe some of life's best moments happen when people who were once strangers sit together, share a meal, and start a conversation.",
  },
  {
    icon: UtensilsCrossed,
    title: "Bring your own flavour",
    description:
      "Bring the food you love and enjoy it your way. Every Bite is an opportunity to share tastes, stories, and experiences with others.",
  },
  {
    icon: Leaf,
    title: "Make room for new experiences",
    description:
      "A spontaneous picnic, a shared lunch, or a conversation with someone new. Small gatherings can lead to unexpected friendships and favourite memories.",
  },
];

const moments = [
  {
    image:
      "https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=1000&q=85",
    alt: "People enjoying a meal together at a social gathering",
    label: "Meet your people",
    description: "New faces, easy conversations, and shared moments.",
    className: "aspect-[4/5]",
  },
  {
    image:
      "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1000&q=85",
    alt: "Friends spending time together outdoors",
    label: "Find your community",
    description: "Good company can turn an ordinary day into a memory.",
    className: "aspect-[4/3]",
  },
  {
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=1000&q=85",
    alt: "Fresh food ready to be enjoyed and shared",
    label: "Bring your flavour",
    description: "Bring what you love and enjoy the experience together.",
    className: "aspect-[4/5]",
  },
];

export default function AboutPage() {
  return (
    <>
      <Header />

      <main
        className="overflow-hidden"
        style={{
          backgroundColor: COLORS.background,
          color: COLORS.text,
        }}
      >
        {/* About hero */}
        <section
          className="relative overflow-hidden"
          style={{ backgroundColor: COLORS.background }}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 size-80 rounded-full opacity-40 blur-3xl"
            style={{ backgroundColor: COLORS.accent }}
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 -left-24 size-80 rounded-full opacity-30 blur-3xl"
            style={{ backgroundColor: COLORS.primaryLight }}
          />

          <div className="relative mx-auto w-full max-w-[1600px] px-5 pb-16 pt-16 sm:px-8 sm:pb-20 sm:pt-20 lg:px-12 lg:pb-24 lg:pt-24 xl:px-16">
            <div className="grid items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
              {/* Hero copy */}
              <div>
                <div className="flex items-center gap-3">
                  <span
                    className="h-px w-10"
                    style={{ backgroundColor: COLORS.secondary }}
                  />

                  <span
                    className="text-xs font-bold uppercase tracking-[0.22em]"
                    style={{ color: COLORS.primary }}
                  >
                    The story behind BYOBite
                  </span>
                </div>

                <h1
                  className="mt-8 max-w-5xl text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl md:text-7xl lg:text-[5.5rem]"
                  style={{ color: COLORS.primary }}
                >
                  Food is the{" "}
                  <span
                    className="font-normal italic"
                    style={{ color: COLORS.secondary }}
                  >
                    beginning.
                  </span>
                  <br />
                  People are the
                  <br className="hidden sm:block" /> whole point.
                </h1>

                <p
                  className="mt-7 max-w-2xl text-base leading-8 sm:text-lg"
                  style={{ color: COLORS.textSecondary }}
                >
                  What if meeting new people was as simple as sharing
                  a meal? BYOBite brings people together through social
                  gatherings where you can bring your favourite food,
                  meet new faces, and turn strangers into friends.
                </p>

                <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                  <Link
                    href="/bites"
                    className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full px-7 py-3.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:shadow-lg"
                    style={{
                      backgroundColor: COLORS.primary,
                      color: COLORS.textInverse,
                      boxShadow: `0 8px 24px ${COLORS.shadow}`,
                    }}
                  >
                    Find your people
                    <ArrowRight
                      size={17}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </Link>

                  <Link
                    href="/host-a-bite"
                    className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-full border px-7 py-3.5 text-sm font-semibold transition duration-200 hover:-translate-y-0.5 hover:bg-white"
                    style={{
                      borderColor: COLORS.borderStrong,
                      color: COLORS.primary,
                    }}
                  >
                    Bring people together
                    <ArrowUpRight
                      size={17}
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                  </Link>
                </div>

                {/* Core experience shortcuts */}
                <div
                  className="mt-14 grid max-w-2xl grid-cols-1 border-t pt-6 sm:grid-cols-2 sm:pt-8"
                  style={{ borderColor: COLORS.border }}
                >
                  {[
                    {
                      icon: Users,
                      title: "Join a Bite",
                      description: "Meet new people over shared food.",
                      href: "/bites",
                    },
                    {
                      icon: CalendarPlus,
                      title: "Host a Bite",
                      description: "Create a gathering of your own.",
                      href: "/host-a-bite",
                    },
                  ].map((item) => {
                    const Icon = item.icon;

                    return (
                      <Link
                        key={item.title}
                        href={item.href}
                        className="group flex items-start gap-3 py-4 transition sm:py-2 sm:pr-4"
                      >
                        <span
                          className="flex size-11 shrink-0 items-center justify-center rounded-full transition duration-200 group-hover:scale-105"
                          style={{
                            backgroundColor: COLORS.surfaceSecondary,
                            color: COLORS.primary,
                          }}
                        >
                          <Icon size={20} strokeWidth={1.7} />
                        </span>

                        <span className="min-w-0 pt-0.5">
                          <span
                            className="block text-xs font-bold uppercase tracking-[0.12em]"
                            style={{ color: COLORS.primary }}
                          >
                            {item.title}
                          </span>

                          <span
                            className="mt-2 block text-sm leading-6"
                            style={{ color: COLORS.textSecondary }}
                          >
                            {item.description}
                          </span>
                        </span>

                        <ArrowUpRight
                          size={15}
                          className="ml-auto shrink-0 opacity-0 transition group-hover:translate-x-0.5 group-hover:opacity-100"
                          color={COLORS.secondary}
                        />
                      </Link>
                    );
                  })}
                </div>

                <div
                  className="mt-8 flex max-w-2xl items-center gap-3 border-t pt-6"
                  style={{ borderColor: COLORS.border }}
                >
                  <Heart
                    size={21}
                    strokeWidth={1.6}
                    color={COLORS.secondary}
                    className="shrink-0"
                  />

                  <p
                    className="text-sm leading-6"
                    style={{ color: COLORS.textSecondary }}
                  >
                    Less about what is on the table.{" "}
                    <span
                      className="font-semibold"
                      style={{ color: COLORS.text }}
                    >
                      More about who is sitting around it.
                    </span>
                  </p>
                </div>
              </div>

              {/* Hero image */}
              <div className="relative mx-auto w-full max-w-xl lg:max-w-none">
                <div
                  aria-hidden="true"
                  className="absolute -right-4 -top-4 size-32 rounded-full opacity-60 blur-3xl"
                  style={{ backgroundColor: COLORS.accent }}
                />

                <div
                  className="relative aspect-[4/5] overflow-hidden rounded-[2rem]"
                  style={{
                    backgroundColor: COLORS.surfaceSecondary,
                  }}
                >
                  <Image
                    src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=1200&q=85"
                    alt="Friends connecting and enjoying time together outdoors"
                    fill
                    priority
                    sizes="(max-width: 1023px) 100vw, 45vw"
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#182D23]/75 via-transparent to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
                    <span
                      className="inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-semibold"
                      style={{
                        backgroundColor: COLORS.surface,
                        color: COLORS.primary,
                      }}
                    >
                      <Sparkles size={14} />
                      The BYOBite feeling
                    </span>

                    <p className="mt-4 max-w-md text-3xl font-semibold leading-tight text-white sm:text-4xl">
                      Come for the Bite.
                      <span
                        className="mt-1 block font-normal italic"
                        style={{ color: COLORS.accent }}
                      >
                        Stay for the people.
                      </span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why we exist */}
       
<section
  className="border-y"
  style={{
    backgroundColor: COLORS.surface,
    borderColor: COLORS.borderLight,
  }}
>
  <div className="mx-auto grid w-full max-w-[1600px] gap-8 px-5 py-14 sm:px-8 sm:py-16 lg:grid-cols-[0.7fr_1.3fr] lg:items-start lg:gap-20 lg:px-12 lg:py-20 xl:px-16">
    <div>
      <p
        className="text-xs font-bold tracking-[0.18em]"
        style={{ color: COLORS.secondary }}
      >
        WHY WE EXIST
      </p>

      <h2
        className="mt-4 max-w-md text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl"
        style={{ color: COLORS.primary }}
      >
        A little food. A little courage. A lot more connection.
      </h2>
    </div>

    <div className="space-y-5">
      <p
        className="text-base leading-8 sm:text-lg"
        style={{ color: COLORS.textSecondary }}
      >
        Making new friends as an adult isn't always easy.
        We have busy schedules, familiar routines, and fewer
        opportunities to meet people outside our usual circles.
        Sometimes, all it takes is a shared interest and a
        reason to sit down together.
      </p>

      <p
        className="text-base leading-8 sm:text-lg"
        style={{ color: COLORS.textSecondary }}
      >
        <span
          className="font-semibold"
          style={{ color: COLORS.primary }}
        >
          That's the idea behind BYOBite.
        </span>{" "}
        We're creating a space where people can discover
        gatherings, join a Bite, or host one of their own.
        It's about sharing experiences, enjoying good food,
        meeting people you might never have crossed paths with,
        and making room for new friendships. Whether you bring
        something to share or simply come as you are, there's
        a place for you at the table.
      </p>

      {/* Meaning Behind BYOBite */}
      <div
        className="rounded-xl border p-5 sm:p-6"
        style={{
          borderColor: COLORS.borderLight,
          backgroundColor: COLORS.primaryLight,
        }}
      >
        <p
          className="text-xs font-bold uppercase tracking-[0.18em]"
          style={{ color: COLORS.secondary }}
        >
          THE IDEA BEHIND OUR NAME
        </p>

        <h3
          className="mt-3 text-xl font-semibold sm:text-2xl"
          style={{ color: COLORS.primary }}
        >
          BYOBite = Bring Your Own Bite.
        </h3>

        <p
          className="mt-3 text-sm leading-7 sm:text-base"
          style={{ color: COLORS.textSecondary }}
        >
          BYOBite was born from the simple idea of bringing
          people together through food. The name captures the
          spirit of sharing a meal, discovering new flavours,
          and creating connections around the table.
        </p>

        <p
          className="mt-3 text-sm leading-7 sm:text-base"
          style={{ color: COLORS.textSecondary }}
        >
          But bringing food isn't a requirement. You can bring
          something to share or simply show up ready for good
          conversations and new connections. Because it's not
          just about what you bring to the table — it's about
          the people you meet around it.
        </p>
      </div>

      <div
        className="inline-flex items-center gap-3 rounded-xl px-4 py-3"
        style={{ backgroundColor: COLORS.primaryLight }}
      >
        <Sparkles size={18} color={COLORS.primary} />

        <span
          className="text-sm font-medium"
          style={{ color: COLORS.primary }}
        >
          Your food. Your people. Your kind of gathering.
        </span>
      </div>
    </div>
  </div>
</section>


        {/* Two core experiences */}
        <section
          id="our-experience"
          className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16"
        >
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p
                className="text-xs font-bold tracking-[0.18em]"
                style={{ color: COLORS.secondary }}
              >
                TWO WAYS TO CONNECT
              </p>

              <h2
                className="mt-4 text-3xl font-semibold leading-tight tracking-[-0.045em] sm:text-4xl lg:text-5xl"
                style={{ color: COLORS.primary }}
              >
                Your next connection starts here.
              </h2>
            </div>

            <p
              className="max-w-md text-sm leading-7 sm:text-base"
              style={{ color: COLORS.textSecondary }}
            >
              Join a gathering and meet someone new, or be the person
              who brings everyone together. There's a place for you
              in the BYOBite community.
            </p>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:mt-14 lg:gap-6">
            {experiences.map((experience) => {
              const Icon = experience.icon;

              return (
                <article
                  key={experience.number}
                  className="group flex h-full flex-col rounded-[1.5rem] border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-8 lg:p-10"
                  style={{
                    backgroundColor: COLORS.surface,
                    borderColor: COLORS.borderLight,
                  }}
                >
                  <div className="flex items-center justify-between">
                    <span
                      className="text-xs font-bold tracking-[0.15em]"
                      style={{ color: COLORS.textMuted }}
                    >
                      {experience.number} / 02
                    </span>

                    <span
                      className="flex size-12 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:scale-105"
                      style={{
                        backgroundColor: COLORS.primaryLight,
                        color: COLORS.primary,
                      }}
                    >
                      <Icon size={22} strokeWidth={1.7} />
                    </span>
                  </div>

                  <h3
                    className="mt-7 text-2xl font-semibold tracking-tight sm:text-3xl"
                    style={{ color: COLORS.primary }}
                  >
                    {experience.title}
                  </h3>

                  <p
                    className="mt-2 text-sm font-medium"
                    style={{ color: COLORS.secondary }}
                  >
                    {experience.subtitle}
                  </p>

                  <p
                    className="mt-4 flex-1 text-sm leading-7 sm:text-base"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {experience.description}
                  </p>

                  <Link
                    href={experience.href}
                    className="mt-7 inline-flex items-center gap-2 border-t pt-5 text-sm font-semibold transition-all group-hover:gap-3"
                    style={{
                      borderColor: COLORS.borderLight,
                      color: COLORS.primary,
                    }}
                  >
                    {experience.linkText}
                    <ArrowRight size={16} />
                  </Link>
                </article>
              );
            })}
          </div>
        </section>

        {/* Brand values */}
        <section
          className="border-y"
          style={{
            backgroundColor: COLORS.surfaceSecondary,
            borderColor: COLORS.borderLight,
          }}
        >
          <div className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
            <div className="mx-auto max-w-2xl text-center">
              <p
                className="text-xs font-bold tracking-[0.18em]"
                style={{ color: COLORS.secondary }}
              >
                WHAT MATTERS TO US
              </p>

              <h2
                className="mt-4 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl lg:text-5xl"
                style={{ color: COLORS.primary }}
              >
                The little things that make a big difference.
              </h2>

              <p
                className="mt-5 text-sm leading-7 sm:text-base"
                style={{ color: COLORS.textSecondary }}
              >
                Every gathering is different. What matters is creating
                welcoming opportunities to share food, meet people,
                and feel part of something.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-3 lg:mt-16">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <div
                    key={value.title}
                    className="rounded-[1.5rem] border p-6 sm:p-8"
                    style={{
                      backgroundColor: COLORS.surface,
                      borderColor: COLORS.borderLight,
                    }}
                  >
                    <div
                      className="flex size-12 items-center justify-center rounded-2xl"
                      style={{
                        backgroundColor: COLORS.primaryLight,
                        color: COLORS.primary,
                      }}
                    >
                      <Icon size={22} strokeWidth={1.7} />
                    </div>

                    <h3
                      className="mt-6 text-lg font-semibold"
                      style={{ color: COLORS.primary }}
                    >
                      {value.title}
                    </h3>

                    <p
                      className="mt-3 text-sm leading-7"
                      style={{ color: COLORS.textSecondary }}
                    >
                      {value.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Inspiration gallery */}
        <section className="mx-auto w-full max-w-[1600px] px-5 py-16 sm:px-8 sm:py-20 lg:px-12 lg:py-24 xl:px-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p
                className="text-xs font-bold tracking-[0.18em]"
                style={{ color: COLORS.secondary }}
              >
                THE BYOBITE FEELING
              </p>

              <h2
                className="mt-4 text-3xl font-semibold tracking-[-0.045em] sm:text-4xl lg:text-5xl"
                style={{ color: COLORS.primary }}
              >
                More than a meal.
                <span
                  className="block font-normal italic"
                  style={{ color: COLORS.secondary }}
                >
                  A memory in the making.
                </span>
              </h2>
            </div>

            <p
              className="max-w-md text-sm leading-7 sm:text-base"
              style={{ color: COLORS.textSecondary }}
            >
              New conversations, shared food, and people who might
              become your next favourite friends.
            </p>
          </div>

          <div className="mt-10 grid items-start gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {moments.map((moment, index) => (
              <article
                key={moment.label}
                className={`group ${index === 1 ? "lg:mt-12" : ""}`}
              >
                <div
                  className={`relative overflow-hidden rounded-[1.5rem] ${moment.className}`}
                  style={{ backgroundColor: COLORS.surfaceSecondary }}
                >
                  <Image
                    src={moment.image}
                    alt={moment.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#182D23]/75 via-transparent to-transparent" />

                  <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6">
                    <p className="text-xl font-semibold text-white">
                      {moment.label}
                    </p>

                    <p className="mt-2 text-sm leading-6 text-white/80">
                      {moment.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Closing CTA */}
        <section className="px-5 pb-16 sm:px-8 sm:pb-20 lg:px-12 xl:px-16">
          <div
            className="relative mx-auto max-w-[1500px] overflow-hidden rounded-[2rem] px-6 py-14 sm:px-12 sm:py-16 lg:rounded-[2.5rem] lg:py-20"
            style={{ backgroundColor: COLORS.primary }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-28 size-72 rounded-full border border-white/10"
            />

            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-36 -left-16 size-80 rounded-full border border-white/10"
            />

            <div className="relative mx-auto max-w-3xl text-center">
              <div
                className="mx-auto flex size-12 items-center justify-center rounded-2xl"
                style={{
                  backgroundColor: "rgba(255,255,255,0.12)",
                  color: COLORS.accent,
                }}
              >
                <HandHeart size={23} />
              </div>

              <h2 className="mt-6 text-3xl font-semibold leading-tight tracking-[-0.04em] text-white sm:text-4xl lg:text-5xl">
                Meet strangers.
                <span
                  className="block font-normal italic"
                  style={{ color: COLORS.accent }}
                >
                  Make room for friendship.
                </span>
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                Your next favourite memory could begin with a shared
                meal and a simple hello. Join a Bite or create a
                gathering that brings people together.
              </p>

              <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  href="/bites"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                  style={{ color: COLORS.primary }}
                >
                  <Users size={17} />
                  Join a Bite
                  <ArrowRight size={16} />
                </Link>

                <Link
                  href="/host-a-bite"
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  <CalendarPlus size={17} />
                  Host a Bite
                </Link>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-5 gap-y-3 text-xs text-white/70">
                <span className="inline-flex items-center gap-1.5">
                  <Check size={14} />
                  Meet new people
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Check size={14} />
                  Share good food
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Check size={14} />
                  Make memories
                </span>
              </div>

              <div className="mt-6 flex items-center justify-center gap-2 text-sm text-white/60">
                <MessageCircleHeart size={16} />
                Good food is better together.
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
