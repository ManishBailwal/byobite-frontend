"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
 
  Mail,
  MapPin,
  MessageCircle,
  Send,
  Sparkles,
  UtensilsCrossed,
} from "lucide-react";
import { COLORS } from "@/lib/colors";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const contactReasons = [
  "General enquiry",
  "Finding a place",
  "Hosting a Bite",
  "Joining a Bite",
  "Venue partnership",
  "Something else",
];

const contactDetails = [
  {
    icon: Mail,
    eyebrow: "WRITE TO US",
    title: "Drop us a note",
    value: "hello@bringyourownbite.com",
    href: "mailto:hello@bringyourownbite.com",
    description: "Questions, ideas, or just want to say hello?",
  },
  {
    icon: MessageCircle,
    eyebrow: "YOUR IDEAS MATTER",
    title: "Let's talk",
    value: "We're all ears",
    href: "mailto:hello@bringyourownbite.com?subject=Let's%20talk%20BYOBite",
    description: "Share feedback or tell us what you'd love to see.",
  },
  {
    icon: MapPin,
    eyebrow: "ROOTED IN",
    title: "Uttarakhand, India",
    value: "Made for good company",
    href: "/explore",
    description: "Discover the places and people around you.",
  },
];

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    reason: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  function handleChange(
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const subject = encodeURIComponent(
      form.subject.trim() || `${form.reason} — BYOBite enquiry`
    );

    const body = encodeURIComponent(
      `Hi BYOBite team,\n\n${form.message}\n\nRegards,\n${form.name}\n${form.email}\nEnquiry type: ${form.reason}`
    );

    window.location.href = `mailto:hello@bringyourownbite.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  }

  const inputClass =
    "mt-2.5 w-full rounded-xl border bg-white px-4 py-3.5 text-sm outline-none transition placeholder:text-[#A19A8F] focus:border-[#244638] focus:ring-4 focus:ring-[#244638]/10";

  return (
    <main
      className="min-h-screen overflow-hidden"
      style={{
        backgroundColor: COLORS.background,
        color: COLORS.text,
      }}
    >
        <Header/>
      {/* Hero */}
      <section className="relative">
        <div className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full opacity-40 blur-3xl" style={{ backgroundColor: COLORS.accent }} />
        <div className="pointer-events-none absolute -left-28 top-44 size-72 rounded-full opacity-25 blur-3xl" style={{ backgroundColor: COLORS.primaryLight }} />

        <div className="relative mx-auto grid w-full max-w-[1600px] gap-12 px-5 pb-16 pt-12 sm:px-8 sm:pb-20 sm:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-16 lg:px-12 lg:pb-24 lg:pt-20 xl:px-16">
          <div className="max-w-2xl">
            <Link
              href="/"
              className="mb-9 inline-flex items-center gap-2 text-sm font-medium transition hover:gap-3"
              style={{ color: COLORS.textSecondary }}
            >
              <ArrowLeft size={16} />
              Back to home
            </Link>

            <div
              className="mb-6 inline-flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs font-semibold tracking-wide"
              style={{
                color: COLORS.primary,
                backgroundColor: COLORS.surface,
                borderColor: COLORS.border,
              }}
            >
              <Sparkles size={15} color={COLORS.secondary} />
              WE’RE HAPPY YOU’RE HERE
            </div>

            <h1
              className="max-w-xl text-5xl font-semibold leading-[1.06] tracking-[-0.055em] sm:text-6xl lg:text-7xl"
              style={{ color: COLORS.primary }}
            >
              Have a little
              <br />
              <span className="font-normal italic" style={{ color: COLORS.secondary }}>
                something
              </span>{" "}
              to say?
            </h1>

            <p
              className="mt-7 max-w-lg text-base leading-8 sm:text-lg"
              style={{ color: COLORS.textSecondary }}
            >
              A question, an idea, a place we should know about, or a Bite you
              can’t wait to host? We’d love to hear from you.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#contact-form"
                className="group inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5"
                style={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.textInverse,
                  boxShadow: `0 10px 24px ${COLORS.shadow}`,
                }}
              >
                Send us a message
                <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
              </a>
              <a
                href="mailto:hello@bringyourownbite.com"
                className="inline-flex min-h-12 items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition hover:bg-white"
                style={{ color: COLORS.primary }}
              >
                <Mail size={17} />
                Email us directly
              </a>
            </div>

            <div className="mt-10 flex items-center gap-3 border-t pt-6" style={{ borderColor: COLORS.border }}>
              <div className="flex -space-x-2">
                <span className="flex size-9 items-center justify-center rounded-full border-2 text-sm" style={{ backgroundColor: "#E8D8C5", borderColor: COLORS.background }}>🍲</span>
                <span className="flex size-9 items-center justify-center rounded-full border-2 text-sm" style={{ backgroundColor: "#DDE7D9", borderColor: COLORS.background }}>🥗</span>
                <span className="flex size-9 items-center justify-center rounded-full border-2 text-sm" style={{ backgroundColor: "#F3D9CD", borderColor: COLORS.background }}>🍰</span>
              </div>
              <p className="text-sm leading-6" style={{ color: COLORS.textSecondary }}>
                Good conversations start with a hello.
                <span className="block font-medium" style={{ color: COLORS.text }}>
                  Let’s make yours count.
                </span>
              </p>
            </div>
          </div>

          {/* Editorial visual */}
          <div className="relative mx-auto w-full max-w-xl lg:ml-auto">
            <div
              className="relative aspect-[4/4.25] overflow-hidden rounded-[2rem] sm:rounded-[2.5rem]"
              style={{ backgroundColor: COLORS.surfaceSecondary }}
            >
              <div className="absolute inset-0">
                <div
                  className="absolute inset-0"
                  style={{
                    background:
                      "linear-gradient(155deg, #E6D7C2 0%, #D7C8AD 42%, #A8B7A0 100%)",
                  }}
                />
                <div className="absolute -right-10 top-10 size-64 rounded-full border border-white/30" />
                <div className="absolute -right-1 top-20 size-48 rounded-full border border-white/40" />
                <div className="absolute -left-12 bottom-0 h-2/5 w-[130%] rounded-t-[50%] rotate-[-8deg]" style={{ backgroundColor: "#526C53" }} />
                <div className="absolute -left-12 bottom-[-15%] h-1/3 w-[130%] rounded-t-[50%] rotate-[7deg]" style={{ backgroundColor: COLORS.primary }} />

                <div className="absolute left-[13%] top-[16%] rotate-[-9deg] rounded-2xl bg-white p-3 shadow-xl sm:p-4">
                  <div className="flex size-24 items-center justify-center rounded-xl sm:size-32" style={{ backgroundColor: "#F6EBDD" }}>
                    <UtensilsCrossed size={56} strokeWidth={1.2} color={COLORS.primary} />
                  </div>
                  <p className="mt-3 text-xs font-semibold tracking-wide" style={{ color: COLORS.primary }}>
                    MADE TO BE SHARED
                  </p>
                </div>

                <div className="absolute right-[9%] top-[37%] flex size-20 items-center justify-center rounded-full border-4 border-white/80 text-3xl shadow-lg sm:size-24" style={{ backgroundColor: "#D87852" }}>
                  🥑
                </div>

                <div className="absolute bottom-[15%] right-[12%] flex size-24 items-center justify-center rounded-full border-[6px] border-[#E6D7C2] text-4xl shadow-2xl sm:size-32" style={{ backgroundColor: "#F5E9D7" }}>
                  🥖
                </div>

                <div className="absolute bottom-[8%] left-[9%] flex size-16 items-center justify-center rounded-full border-4 border-white/70 text-2xl shadow-lg sm:size-20" style={{ backgroundColor: "#EBC7A9" }}>
                  🍋
                </div>
              </div>

              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/50 bg-white/90 p-4 shadow-lg backdrop-blur-md sm:inset-x-6 sm:bottom-6 sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="flex size-11 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: COLORS.primaryLight, color: COLORS.primary }}>
                    <MessageCircle size={21} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-semibold" style={{ color: COLORS.primary }}>
                      Every good thing starts somewhere.
                    </p>
                    <p className="mt-1 text-xs leading-5" style={{ color: COLORS.textSecondary }}>
                      Sometimes, it starts with a message.
                    </p>
                  </div>
                  <ArrowDownRight size={20} color={COLORS.secondary} />
                </div>
              </div>
            </div>

            <div className="absolute -left-3 top-[43%] hidden rounded-2xl border bg-white p-3.5 shadow-lg sm:block lg:-left-8" style={{ borderColor: COLORS.borderLight }}>
              <div className="flex items-center gap-2">
                <span className="size-2.5 rounded-full" style={{ backgroundColor: COLORS.success }} />
                <span className="text-xs font-semibold" style={{ color: COLORS.text }}>Always open to ideas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact options */}
      <section className="border-y" style={{ backgroundColor: COLORS.surface, borderColor: COLORS.borderLight }}>
        <div className="mx-auto grid w-full max-w-[1600px] gap-4 px-5 py-8 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-12 lg:py-10 xl:px-16">
          {contactDetails.map((item) => {
            const Icon = item.icon;

            return (
              <a
                key={item.title}
                href={item.href}
                className="group flex gap-4 rounded-2xl border p-5 transition duration-200 hover:-translate-y-1 hover:shadow-lg sm:p-6"
                style={{ borderColor: COLORS.borderLight, backgroundColor: COLORS.background }}
              >
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl transition group-hover:scale-105" style={{ backgroundColor: COLORS.primaryLight, color: COLORS.primary }}>
                  <Icon size={22} strokeWidth={1.7} />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[10px] font-bold tracking-[0.16em]" style={{ color: COLORS.secondary }}>
                    {item.eyebrow}
                  </p>
                  <h2 className="mt-2 text-base font-semibold" style={{ color: COLORS.text }}>
                    {item.title}
                  </h2>
                  <p className="mt-1 break-words text-sm font-medium" style={{ color: COLORS.primary }}>
                    {item.value}
                  </p>
                  <p className="mt-2 text-xs leading-5" style={{ color: COLORS.textSecondary }}>
                    {item.description}
                  </p>
                </div>
                <ArrowUpRightIcon />
              </a>
            );
          })}
        </div>
      </section>

      {/* Contact form */}
      <section id="contact-form" className="scroll-mt-24">
        <div className="mx-auto grid w-full max-w-[1600px] gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.75fr_1.25fr] lg:gap-20 lg:px-12 lg:py-24 xl:px-16">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="text-xs font-bold tracking-[0.18em]" style={{ color: COLORS.secondary }}>
              LET’S CONNECT
            </p>
            <h2 className="mt-4 max-w-md text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl lg:text-5xl" style={{ color: COLORS.primary }}>
              Tell us what’s
              <span className="block font-normal italic" style={{ color: COLORS.secondary }}>on your mind.</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-7 sm:text-base" style={{ color: COLORS.textSecondary }}>
              Whether you’re planning your first Bite or have an idea that could make BYOBite even better, this is the place to start.
            </p>

            <div className="mt-8 space-y-5">
              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: COLORS.surface, color: COLORS.primary }}>
                  <Clock3 size={17} />
                </span>
                <div>
                  <p className="text-sm font-semibold" style={{ color: COLORS.text }}>A little patience, please</p>
                  <p className="mt-1 text-sm leading-6" style={{ color: COLORS.textSecondary }}>
                    We’ll get back to you as soon as we can. We don’t promise instant replies, but we do value every message.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <span className="mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full" style={{ backgroundColor: COLORS.surface, color: COLORS.primary }}>
                  <HeartIcon />
                </span>
                <div>
                  <p className="text-sm font-semibold" style={{ color: COLORS.text }}>Real people, real conversations</p>
                  <p className="mt-1 text-sm leading-6" style={{ color: COLORS.textSecondary }}>
                    No complicated hoops. Just a friendly conversation about food, places, and people.
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-10 rounded-2xl border p-5 sm:p-6" style={{ backgroundColor: COLORS.surface, borderColor: COLORS.border }}>
              <p className="text-sm font-semibold" style={{ color: COLORS.primary }}>Prefer exploring first?</p>
              <p className="mt-2 text-sm leading-6" style={{ color: COLORS.textSecondary }}>
                Discover a place for your next meal, or find people to share it with.
              </p>
              <Link href="/explore" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold transition hover:gap-3" style={{ color: COLORS.primary }}>
                Explore places <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="rounded-[1.75rem] border bg-white p-5 shadow-[0_18px_70px_rgba(41,40,36,0.06)] sm:rounded-[2rem] sm:p-8 lg:p-10" style={{ borderColor: COLORS.borderLight }}>
            {submitted ? (
              <div className="flex min-h-[440px] flex-col items-center justify-center text-center">
                <div className="flex size-16 items-center justify-center rounded-full" style={{ backgroundColor: COLORS.successLight, color: COLORS.success }}>
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="mt-6 text-2xl font-semibold" style={{ color: COLORS.primary }}>Your email app should be opening.</h3>
                <p className="mt-3 max-w-sm text-sm leading-7" style={{ color: COLORS.textSecondary }}>
                  We’ve prepared your message. Send it from your email app to complete your enquiry.
                </p>
                <a
                  href="mailto:hello@bringyourownbite.com"
                  className="mt-6 inline-flex items-center gap-2 rounded-full px-5 py-3 text-sm font-semibold"
                  style={{ backgroundColor: COLORS.primary, color: COLORS.textInverse }}
                >
                  Open email again <Mail size={16} />
                </a>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="mt-4 text-sm font-medium underline underline-offset-4"
                  style={{ color: COLORS.textSecondary }}
                >
                  Write another message
                </button>
              </div>
            ) : (
              <>
                <div className="mb-8">
                  <div className="flex items-center gap-2 text-xs font-bold tracking-[0.15em]" style={{ color: COLORS.secondary }}>
                    <span className="size-2 rounded-full" style={{ backgroundColor: COLORS.secondary }} />
                    CONTACT FORM
                  </div>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl" style={{ color: COLORS.primary }}>
                    Let’s start a conversation.
                  </h3>
                  <p className="mt-2 text-sm leading-6" style={{ color: COLORS.textSecondary }}>
                    A few details are all we need.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-5 sm:grid-cols-2">
                    <label className="block text-sm font-medium" style={{ color: COLORS.text }}>
                      Your name <span style={{ color: COLORS.secondary }}>*</span>
                      <input
                        required
                        autoComplete="name"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="What should we call you?"
                        className={inputClass}
                        style={{ borderColor: COLORS.border }}
                      />
                    </label>
                    <label className="block text-sm font-medium" style={{ color: COLORS.text }}>
                      Email address <span style={{ color: COLORS.secondary }}>*</span>
                      <input
                        required
                        type="email"
                        autoComplete="email"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className={inputClass}
                        style={{ borderColor: COLORS.border }}
                      />
                    </label>
                  </div>

                  <label className="block text-sm font-medium" style={{ color: COLORS.text }}>
                    What can we help with? <span style={{ color: COLORS.secondary }}>*</span>
                    <select
                      required
                      name="reason"
                      value={form.reason}
                      onChange={handleChange}
                      className={inputClass}
                      style={{ borderColor: COLORS.border, color: form.reason ? COLORS.text : COLORS.textMuted }}
                    >
                      <option value="" disabled>Select a topic</option>
                      {contactReasons.map((reason) => (
                        <option key={reason} value={reason}>{reason}</option>
                      ))}
                    </select>
                  </label>

                  <label className="block text-sm font-medium" style={{ color: COLORS.text }}>
                    Subject <span className="font-normal" style={{ color: COLORS.textMuted }}>(optional)</span>
                    <input
                      name="subject"
                      value={form.subject}
                      onChange={handleChange}
                      placeholder="Give your message a title"
                      className={inputClass}
                      style={{ borderColor: COLORS.border }}
                    />
                  </label>

                  <label className="block text-sm font-medium" style={{ color: COLORS.text }}>
                    Your message <span style={{ color: COLORS.secondary }}>*</span>
                    <textarea
                      required
                      rows={5}
                      minLength={10}
                      name="message"
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Tell us a little more. We're listening..."
                      className={`${inputClass} min-h-36 resize-y`}
                      style={{ borderColor: COLORS.border }}
                    />
                    <span className="mt-2 block text-xs font-normal" style={{ color: COLORS.textMuted }}>
                      A little context helps us point you in the right direction.
                    </span>
                  </label>

                  <button
                    type="submit"
                    className="group inline-flex min-h-13 w-full items-center justify-center gap-2 rounded-full px-6 py-4 text-sm font-semibold transition hover:-translate-y-0.5 hover:shadow-lg sm:w-auto"
                    style={{ backgroundColor: COLORS.primary, color: COLORS.textInverse }}
                  >
                    Prepare my message
                    <Send size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                  </button>

                  <p className="text-xs leading-5" style={{ color: COLORS.textMuted }}>
                    Your email app will open with your message prepared. You’ll need to send the email to complete your enquiry.
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </section>


      <Footer/>
    </main>
  );
}

function ArrowUpRightIcon() {
  return (
    <span className="mt-1 shrink-0 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" style={{ color: COLORS.secondary }}>
      <ArrowRight size={17} />
    </span>
  );
}

function HeartIcon() {
  return <Sparkles size={17} />;
}
