
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  MapPin,
  Sparkles,
  Users,
  Utensils,
  ImagePlus,
  Eye,
} from "lucide-react";
import { COLORS } from "@/lib/colors";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const categories = [
  "Picnic",
  "Potluck",
  "Coffee & Chat",
  "Foodie Meetup",
  "Outdoor Dining",
  "Other",
];

type BiteForm = {
  title: string;
  description: string;
  category: string;
  date: string;
  time: string;
  location: string;
  venue: string;
  capacity: number;
  foodPlan: string;
  visibility: string;
};

const initialForm: BiteForm = {
  title: "",
  description: "",
  category: "Picnic",
  date: "",
  time: "11:00",
  location: "",
  venue: "",
  capacity: 8,
  foodPlan: "Bring your own food",
  visibility: "Public",
};

export default function HostABitePage() {
  const [form, setForm] = useState<BiteForm>(initialForm);
  const [showPreview, setShowPreview] = useState(false);
  const [published, setPublished] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);

 const [minDate, setMinDate] = useState("");

useEffect(() => {
  const today = new Date();

  const formattedDate = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  setMinDate(formattedDate);
}, []);

  function updateForm<K extends keyof BiteForm>(
    key: K,
    value: BiteForm[K]
  ) {
    setForm((current) => ({ ...current, [key]: value }));
    setPublished(false);
    setErrors([]);
  }

  function validateForm() {
    const nextErrors: string[] = [];

    if (!form.title.trim()) nextErrors.push("Add a title for your Bite.");
    if (!form.description.trim())
      nextErrors.push("Tell people what your gathering is about.");
    if (!form.date) nextErrors.push("Choose a date.");
    if (form.date && form.date < minDate)
      nextErrors.push("Choose today or a future date.");
    if (!form.time) nextErrors.push("Choose a start time.");
    if (!form.location.trim())
      nextErrors.push("Add the city or area.");
    if (!form.venue.trim())
      nextErrors.push("Add a venue or meeting point.");
    if (form.capacity < 2 || form.capacity > 100)
      nextErrors.push("Guest capacity must be between 2 and 100.");

    setErrors(nextErrors);
    return nextErrors.length === 0;
  }

  function handlePreview() {
    if (!validateForm()) {
      setShowPreview(false);
      return;
    }

    setShowPreview(true);
    setPublished(false);
  }

  function handlePublish() {
    if (!validateForm()) {
      setShowPreview(false);
      return;
    }

    // Demo only: no backend record is created.
    setPublished(true);
    setShowPreview(false);
  }

  const inputClass =
    "mt-2 w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2";

  const inputStyle = {
    backgroundColor: COLORS.surface,
    color: COLORS.text,
    borderColor: COLORS.border,
    "--tw-ring-color": COLORS.focusRing,
  } as React.CSSProperties;

  return (
    <main
      className="min-h-screen"
      style={{ backgroundColor: COLORS.background, color: COLORS.text }}
    >
        <Header/>
      {/* Page heading */}
      <section className="mx-auto max-w-[1200px] px-5 pb-10 pt-8 sm:px-8 sm:pt-12 lg:px-12">
        <Link
          href="/bites"
          className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-70"
          style={{ color: COLORS.primary }}
        >
          <ArrowLeft size={17} />
          Back to Bites
        </Link>

        <div className="mt-8 grid items-center gap-8 lg:grid-cols-[1fr_auto]">
          <div>
            <span
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em]"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              <Sparkles size={14} />
              Bring people together
            </span>

            <h1 className="mt-5 max-w-2xl text-4xl font-semibold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Your Bite.
              <br />
              <span style={{ color: COLORS.primary }}>Your gathering.</span>
            </h1>

            <p
              className="mt-5 max-w-xl text-base leading-7 sm:text-lg sm:leading-8"
              style={{ color: COLORS.textSecondary }}
            >
              Create a little gathering around food, invite people who share
              your vibe, and turn an ordinary day into a memorable one.
            </p>
          </div>

          <div
            className="hidden items-center gap-4 rounded-2xl border p-5 sm:flex"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
            }}
          >
            <div
              className="flex h-12 w-12 items-center justify-center rounded-xl"
              style={{ backgroundColor: COLORS.primaryLight }}
            >
              <Users size={23} color={COLORS.primary} />
            </div>
            <div>
              <p className="font-semibold">Made for connection</p>
              <p
                className="mt-1 text-sm"
                style={{ color: COLORS.textSecondary }}
              >
                Good food, good company.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pb-16 sm:px-8 lg:px-12 lg:pb-24">
        <div className="grid items-start gap-8 lg:grid-cols-[1fr_340px]">
          {/* Form */}
          <div
            className="rounded-2xl border p-5 sm:p-8"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
              boxShadow: `0 12px 35px ${COLORS.shadow}`,
            }}
          >
            <div className="mb-8">
              <p
                className="text-xs font-semibold uppercase tracking-[0.15em]"
                style={{ color: COLORS.secondary }}
              >
                Make it yours
              </p>
              <h2 className="mt-2 text-2xl font-semibold tracking-tight">
                Create your Bite
              </h2>
              <p
                className="mt-2 text-sm leading-6"
                style={{ color: COLORS.textSecondary }}
              >
                Start with the basics. You can refine the experience as your
                gathering takes shape.
              </p>
            </div>

            {published && (
              <div
                role="status"
                className="mb-6 flex items-start gap-3 rounded-xl border p-4"
                style={{
                  backgroundColor: COLORS.successLight,
                  borderColor: COLORS.focusRing,
                  color: COLORS.success,
                }}
              >
                <Check size={20} className="mt-0.5 shrink-0" />
                <div>
                  <p className="font-semibold">Demo published successfully!</p>
                  <p className="mt-1 text-sm">
                    Your form is complete, but this demo has not saved your
                    gathering to a database or made it visible to other users.
                  </p>
                </div>
              </div>
            )}

            {errors.length > 0 && (
              <div
                role="alert"
                className="mb-6 rounded-xl border p-4"
                style={{
                  backgroundColor: COLORS.errorLight,
                  borderColor: COLORS.error,
                  color: COLORS.error,
                }}
              >
                <p className="font-semibold">
                  Please check the following:
                </p>
                <ul className="mt-2 list-inside list-disc space-y-1 text-sm">
                  {errors.map((error) => (
                    <li key={error}>{error}</li>
                  ))}
                </ul>
              </div>
            )}

            <form
              onSubmit={(event) => {
                event.preventDefault();
                handlePreview();
              }}
            >
              {/* Basic details */}
              <div className="space-y-5">
                <div>
                  <label htmlFor="bite-title" className="text-sm font-semibold">
                    Give your Bite a name *
                  </label>
                  <input
                    id="bite-title"
                    required
                    maxLength={80}
                    value={form.title}
                    onChange={(event) =>
                      updateForm("title", event.target.value)
                    }
                    placeholder="e.g. Sunday Garden Picnic"
                    className={inputClass}
                    style={inputStyle}
                  />
                  <p
                    className="mt-1.5 text-xs"
                    style={{ color: COLORS.textMuted }}
                  >
                    {form.title.length}/80 characters
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="bite-description"
                    className="text-sm font-semibold"
                  >
                    Tell people about it *
                  </label>
                  <textarea
                    id="bite-description"
                    required
                    maxLength={500}
                    rows={4}
                    value={form.description}
                    onChange={(event) =>
                      updateForm("description", event.target.value)
                    }
                    placeholder="What's the plan? What makes this gathering special?"
                    className={`${inputClass} resize-y`}
                    style={inputStyle}
                  />
                  <p
                    className="mt-1.5 text-xs"
                    style={{ color: COLORS.textMuted }}
                  >
                    {form.description.length}/500 characters
                  </p>
                </div>

                <div>
                  <label htmlFor="bite-category" className="text-sm font-semibold">
                    What kind of Bite is it? *
                  </label>
                  <select
                    id="bite-category"
                    value={form.category}
                    onChange={(event) =>
                      updateForm("category", event.target.value)
                    }
                    className={inputClass}
                    style={inputStyle}
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Date and time */}
              <div
                className="my-8 border-t"
                style={{ borderColor: COLORS.borderLight }}
              />

              <div className="mb-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <CalendarDays size={19} color={COLORS.primary} />
                  When is it happening?
                </h3>
                <p
                  className="mt-1 text-sm"
                  style={{ color: COLORS.textSecondary }}
                >
                  Choose a date and start time for your gathering.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="bite-date" className="text-sm font-semibold">
                    Date *
                  </label>
                  <input
                    id="bite-date"
                    type="date"
                    required
                    min={minDate}
                    value={form.date}
                    onChange={(event) =>
                      updateForm("date", event.target.value)
                    }
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="bite-time" className="text-sm font-semibold">
                    Start time *
                  </label>
                  <input
                    id="bite-time"
                    type="time"
                    required
                    value={form.time}
                    onChange={(event) =>
                      updateForm("time", event.target.value)
                    }
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>
              </div>

              {/* Location */}
              <div
                className="my-8 border-t"
                style={{ borderColor: COLORS.borderLight }}
              />

              <div className="mb-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <MapPin size={19} color={COLORS.primary} />
                  Where are you meeting?
                </h3>
                <p
                  className="mt-1 text-sm"
                  style={{ color: COLORS.textSecondary }}
                >
                  Choose a place that works for your gathering and food plans.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label
                    htmlFor="bite-location"
                    className="text-sm font-semibold"
                  >
                    City or area *
                  </label>
                  <input
                    id="bite-location"
                    required
                    value={form.location}
                    onChange={(event) =>
                      updateForm("location", event.target.value)
                    }
                    placeholder="e.g. Dehradun, Uttarakhand"
                    className={inputClass}
                    style={inputStyle}
                  />
                </div>

                <div>
                  <label htmlFor="bite-venue" className="text-sm font-semibold">
                    Venue or meeting point *
                  </label>
                  <input
                    id="bite-venue"
                    required
                    value={form.venue}
                    onChange={(event) =>
                      updateForm("venue", event.target.value)
                    }
                    placeholder="e.g. a garden café or public picnic area"
                    className={inputClass}
                    style={inputStyle}
                  />
                  <p
                    className="mt-1.5 text-xs leading-5"
                    style={{ color: COLORS.textMuted }}
                  >
                    Confirm that the venue permits outside food before
                    publishing your gathering.
                  </p>
                </div>
              </div>

              {/* Guest capacity */}
              <div
                className="my-8 border-t"
                style={{ borderColor: COLORS.borderLight }}
              />

              <div className="mb-5">
                <h3 className="flex items-center gap-2 text-lg font-semibold">
                  <Users size={19} color={COLORS.primary} />
                  Who can join?
                </h3>
              </div>

              <div>
                <label
                  htmlFor="bite-capacity"
                  className="text-sm font-semibold"
                >
                  Maximum number of guests
                </label>
                <div className="mt-2 flex items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      updateForm(
                        "capacity",
                        Math.max(2, form.capacity - 1)
                      )
                    }
                    disabled={form.capacity <= 2}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border text-xl disabled:opacity-40"
                    style={{
                      backgroundColor: COLORS.surface,
                      borderColor: COLORS.border,
                    }}
                    aria-label="Decrease guest capacity"
                  >
                    −
                  </button>

                  <input
                    id="bite-capacity"
                    type="number"
                    min={2}
                    max={100}
                    value={form.capacity}
                    onChange={(event) =>
                      updateForm(
                        "capacity",
                        Number(event.target.value)
                      )
                    }
                    className="w-24 rounded-xl border px-3 py-3 text-center text-sm font-semibold outline-none focus:ring-2"
                    style={inputStyle}
                  />

                  <button
                    type="button"
                    onClick={() =>
                      updateForm(
                        "capacity",
                        Math.min(100, form.capacity + 1)
                      )
                    }
                    disabled={form.capacity >= 100}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border text-xl disabled:opacity-40"
                    style={{
                      backgroundColor: COLORS.surface,
                      borderColor: COLORS.border,
                    }}
                    aria-label="Increase guest capacity"
                  >
                    +
                  </button>

                  <span
                    className="text-sm"
                    style={{ color: COLORS.textSecondary }}
                  >
                    guests maximum
                  </span>
                </div>
              </div>

              {/* Food plan */}
              <div className="mt-6">
                <label
                  htmlFor="bite-food"
                  className="text-sm font-semibold"
                >
                  What's the food plan?
                </label>
                <select
                  id="bite-food"
                  value={form.foodPlan}
                  onChange={(event) =>
                    updateForm("foodPlan", event.target.value)
                  }
                  className={inputClass}
                  style={inputStyle}
                >
                  <option>Bring your own food</option>
                  <option>Bring a dish to share</option>
                  <option>Bring your own snacks</option>
                  <option>Food arrangements decided by host</option>
                </select>
              </div>

              {/* Visibility */}
              <div className="mt-6">
                <label
                  htmlFor="bite-visibility"
                  className="text-sm font-semibold"
                >
                  Who can discover your Bite?
                </label>
                <select
                  id="bite-visibility"
                  value={form.visibility}
                  onChange={(event) =>
                    updateForm("visibility", event.target.value)
                  }
                  className={inputClass}
                  style={inputStyle}
                >
                  <option>Public</option>
                  <option>Private invitation</option>
                </select>
                <p
                  className="mt-1.5 text-xs leading-5"
                  style={{ color: COLORS.textMuted }}
                >
                  Visibility is a preview setting only in this version.
                  Publishing does not yet create a public or private event.
                </p>
              </div>

              {/* Actions */}
              <div
                className="mt-8 flex flex-col gap-3 border-t pt-6 sm:flex-row"
                style={{ borderColor: COLORS.borderLight }}
              >
                <button
                  type="submit"
                  className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-semibold transition-opacity hover:opacity-85"
                  style={{
                    backgroundColor: COLORS.primary,
                    color: COLORS.textInverse,
                    boxShadow: `0 8px 20px ${COLORS.shadow}`,
                  }}
                >
                  <Eye size={17} />
                  Preview your Bite
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setForm(initialForm);
                    setErrors([]);
                    setShowPreview(false);
                    setPublished(false);
                  }}
                  className="rounded-xl border px-5 py-3.5 text-sm font-semibold transition-colors hover:bg-stone-50"
                  style={{
                    borderColor: COLORS.border,
                    color: COLORS.textSecondary,
                  }}
                >
                  Reset form
                </button>
              </div>
            </form>
          </div>

          {/* Side information */}
          <aside className="space-y-5 lg:sticky lg:top-8">
            <div
              className="rounded-2xl border p-5 sm:p-6"
              style={{
                backgroundColor: COLORS.primary,
                borderColor: COLORS.primary,
                color: COLORS.textInverse,
              }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                <Utensils size={22} />
              </div>
              <h3 className="mt-5 text-xl font-semibold">
                A little gathering goes a long way.
              </h3>
              <p className="mt-3 text-sm leading-6 text-white/80">
                Great Bites don't need to be elaborate. A good spot, something
                delicious, and people who are happy to share the moment are
                enough.
              </p>
            </div>

            <div
              className="rounded-2xl border p-5 sm:p-6"
              style={{
                backgroundColor: COLORS.surface,
                borderColor: COLORS.border,
              }}
            >
              <h3 className="font-semibold">A few things to remember</h3>

              <div className="mt-5 space-y-4">
                {[
                  {
                    title: "Choose a welcoming venue",
                    description:
                      "Make sure your spot allows the food and gathering you have in mind.",
                  },
                  {
                    title: "Set clear expectations",
                    description:
                      "Let guests know what to bring, when to arrive, and what to expect.",
                  },
                  {
                    title: "Keep everyone comfortable",
                    description:
                      "Consider seating, accessibility, weather, and group size.",
                  },
                ].map((item, index) => (
                  <div key={item.title} className="flex gap-3">
                    <span
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-sm font-semibold"
                      style={{
                        backgroundColor: COLORS.primaryLight,
                        color: COLORS.primary,
                      }}
                    >
                      {index + 1}
                    </span>
                    <div>
                      <p className="text-sm font-semibold">{item.title}</p>
                      <p
                        className="mt-1 text-xs leading-5"
                        style={{ color: COLORS.textSecondary }}
                      >
                        {item.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              className="rounded-2xl border p-5"
              style={{
                backgroundColor: COLORS.surfaceSecondary,
                borderColor: COLORS.border,
              }}
            >
              <div className="flex items-center gap-2">
                <Clock size={17} color={COLORS.primary} />
                <p className="text-sm font-semibold">Your Bite, your pace</p>
              </div>
              <p
                className="mt-2 text-sm leading-6"
                style={{ color: COLORS.textSecondary }}
              >
                Take a moment to plan the details. You can preview everything
                before the next step.
              </p>
            </div>
          </aside>
        </div>
      </section>

      {/* Preview modal */}
      {showPreview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto p-4"
          style={{ backgroundColor: COLORS.overlay }}
          onClick={() => setShowPreview(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="preview-title"
            className="my-auto w-full max-w-xl rounded-2xl border p-6 shadow-2xl sm:p-8"
            style={{
              backgroundColor: COLORS.surface,
              borderColor: COLORS.border,
              color: COLORS.text,
            }}
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p
                  className="text-xs font-semibold uppercase tracking-[0.15em]"
                  style={{ color: COLORS.secondary }}
                >
                  Your gathering
                </p>
                <h2
                  id="preview-title"
                  className="mt-2 text-2xl font-semibold"
                >
                  {form.title}
                </h2>
              </div>

              <button
                onClick={() => setShowPreview(false)}
                className="rounded-lg border px-3 py-2 text-sm"
                style={{ borderColor: COLORS.border }}
              >
                Close
              </button>
            </div>

            <span
              className="mt-4 inline-flex rounded-full px-3 py-1.5 text-xs font-semibold"
              style={{
                backgroundColor: COLORS.primaryLight,
                color: COLORS.primary,
              }}
            >
              {form.category}
            </span>

            <p
              className="mt-4 text-sm leading-6"
              style={{ color: COLORS.textSecondary }}
            >
              {form.description}
            </p>

            <div className="mt-6 space-y-4">
              <div className="flex items-start gap-3">
                <CalendarDays size={18} color={COLORS.primary} />
                <div>
                  <p className="text-sm font-semibold">Date and time</p>
                  <p
                    className="mt-1 text-sm"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {form.date} · {form.time}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <MapPin size={18} color={COLORS.primary} />
                <div>
                  <p className="text-sm font-semibold">{form.venue}</p>
                  <p
                    className="mt-1 text-sm"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {form.location}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Users size={18} color={COLORS.primary} />
                <div>
                  <p className="text-sm font-semibold">
                    Up to {form.capacity} guests
                  </p>
                  <p
                    className="mt-1 text-sm"
                    style={{ color: COLORS.textSecondary }}
                  >
                    {form.visibility} · {form.foodPlan}
                  </p>
                </div>
              </div>
            </div>

            <div
              className="mt-7 rounded-xl border p-3 text-xs leading-5"
              style={{
                backgroundColor: COLORS.warningLight,
                borderColor: COLORS.accent,
                color: COLORS.warning,
              }}
            >
              This is a local preview. Confirm venue permission before hosting.
              Publishing is a demo action until a backend is connected.
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                onClick={() => setShowPreview(false)}
                className="flex-1 rounded-xl border px-4 py-3 text-sm font-semibold"
                style={{
                  borderColor: COLORS.border,
                  color: COLORS.primary,
                }}
              >
                Continue editing
              </button>

              <button
                onClick={handlePublish}
                className="flex flex-1 items-center justify-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold"
                style={{
                  backgroundColor: COLORS.primary,
                  color: COLORS.textInverse,
                }}
              >
                <Check size={17} />
                Publish demo
              </button>
            </div>
          </div>
        </div>
      )}

      <Footer/>
    </main>

  );
}
