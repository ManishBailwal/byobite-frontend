
"use client";

import { useEffect, useState, type FormEvent } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Camera,
  CheckCircle2,
  ImagePlus,
  MapPin,
  Users,
  Utensils,
  X,
  Loader2,
  AlertCircle,
} from "lucide-react";

import {
  bitesApi,
  publicBitesApi,
  type CreateBitePayload,
} from "@/app/api/bites.api";
import { getAccessToken } from "@/app/api/client";

interface CreateBiteFormProps {
  mode?: "user" | "admin";
}

const categories = [
  "BREAKFAST",
  "BRUNCH",
  "LUNCH",
  "DINNER",
  "PICNIC",
  "COFFEE",
  "POTLUCK",
  "BBQ",
  "DESSERT",
  "TEA",
  "STREET_FOOD",
  "FOOD_TASTING",
  "COOKING_TOGETHER",
  "OTHER",
];

const countries = [
  { name: "India", code: "IN" },
  { name: "United States", code: "US" },
  { name: "United Kingdom", code: "GB" },
  { name: "Canada", code: "CA" },
  { name: "Australia", code: "AU" },
  { name: "Germany", code: "DE" },
];

const currencyByCountry: Record<
  string,
  { code: string; symbol: string }
> = {
  IN: { code: "INR", symbol: "₹" },
  US: { code: "USD", symbol: "$" },
  GB: { code: "GBP", symbol: "£" },
  CA: { code: "CAD", symbol: "C$" },
  AU: { code: "AUD", symbol: "A$" },
  DE: { code: "EUR", symbol: "€" },
};

function getErrorMessage(error: unknown) {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}

export default function CreateBiteForm({
  mode = "user",
}: CreateBiteFormProps) {
  const router = useRouter();

  const [category, setCategory] = useState("BRUNCH");
  const [coverImage, setCoverImage] = useState("");
  const [country, setCountry] = useState("India");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [price, setPrice] = useState("0");
  const [minStartDate, setMinStartDate] = useState("");

  const selectedCountry = countries.find(
    (item) => item.name === country,
  );

  const currency = selectedCountry
    ? currencyByCountry[selectedCountry.code]
    : currencyByCountry.IN;

  const isAdmin = mode === "admin";

  // Set the minimum start date after the component mounts.
  // This avoids using new Date() during server prerendering.
  useEffect(() => {
    const now = new Date();

    const localDateTime = new Date(
      now.getTime() - now.getTimezoneOffset() * 60000,
    )
      .toISOString()
      .slice(0, 16);

    setMinStartDate(localDateTime);
  }, []);

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const token = getAccessToken();

    if (!token) {
      alert("Please log in or create an account to host a Bite.");
      router.push("/login?redirect=/host-a-bite");
      return;
    }

    const formData = new FormData(event.currentTarget);

    const title = String(formData.get("title") || "").trim();
    const description = String(
      formData.get("description") || "",
    ).trim();
    const city = String(formData.get("city") || "").trim();

    const startDate = String(formData.get("startDate") || "");
    const endDate = String(formData.get("endDate") || "");

    const maxParticipants = Number(
      formData.get("maxParticipants"),
    );

    // Price is entered in major currency units and sent in minor units.
    const priceValue = String(
      formData.get("price") || "0",
    ).trim();
    const priceAmount = Number(priceValue);

    if (
      !Number.isFinite(priceAmount) ||
      priceAmount < 0 ||
      !Number.isInteger(priceAmount * 100)
    ) {
      setError(
        "Please enter a valid price with up to 2 decimal places.",
      );
      return;
    }

    if (title.length < 3) {
      setError("Bite title must contain at least 3 characters.");
      return;
    }

    if (!description || !city) {
      setError("Please complete all required fields.");
      return;
    }

    if (!startDate || !endDate) {
      setError("Please select the start and end dates.");
      return;
    }

    if (new Date(endDate) <= new Date(startDate)) {
      setError("End date must be after the start date.");
      return;
    }

    if (
      !Number.isInteger(maxParticipants) ||
      maxParticipants < 1
    ) {
      setError("Maximum participants must be at least 1.");
      return;
    }

    if (!selectedCountry) {
      setError("Please select a valid country.");
      return;
    }

    const payload: CreateBitePayload = {
      title,
      description,
      category,
      country: selectedCountry.name,
      countryCode: selectedCountry.code,
      city,
      venueName:
        String(formData.get("venueName") || "").trim() ||
        undefined,
      address:
        String(formData.get("address") || "").trim() ||
        undefined,
      startDate: new Date(startDate).toISOString(),
      endDate: new Date(endDate).toISOString(),
      maxParticipants,
      price: Math.round(priceAmount * 100),
      coverImage: coverImage.trim() || undefined,
      requirements:
        String(formData.get("requirements") || "").trim() ||
        undefined,
    };

    try {
      setLoading(true);

      const response = isAdmin
        ? await bitesApi.create(payload, token)
        : await publicBitesApi.create(payload, token);

      console.log("[Create Bite] API success:", response);

      setSuccess("Your Bite has been created successfully!");
      alert("🎉 Your Bite has been created successfully!");

      router.push(
        isAdmin ? "/adminDashboard/bites" : "/join-a-bite",
      );
    } catch (err) {
      console.error("[Create Bite] API error:", err);
      setError(getErrorMessage(err));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen bg-[#faf9f6] text-[#25251f]">
      <div className="mx-auto max-w-7xl px-5 py-8 sm:py-10 lg:px-8 lg:py-14">
        {/* Page Introduction */}
        <div className="mb-10 max-w-2xl">
          <Link
            href={isAdmin ? "/adminDashboard/bites" : "/"}
            className="mb-6 inline-flex items-center gap-2 text-sm text-[#77776e] transition hover:text-[#426b50]"
          >
            <ArrowLeft size={16} />
            {isAdmin ? "Back to Bites" : "Back to home"}
          </Link>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-[#e9f0e9] px-3 py-1.5 text-xs font-semibold text-[#426b50]">
            <Utensils size={14} />
            HOST A BITE
          </div>

          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Bring people together.
            <span className="block text-[#64866a]">
              Host a Bite.
            </span>
          </h1>

          <p className="mt-4 text-base leading-7 text-[#77776e]">
            Create a gathering, invite new people and turn an
            ordinary meal into a memorable experience.
          </p>
        </div>

        <div className="grid items-start gap-8 lg:grid-cols-[1fr_360px]">
          {/* Main Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-7"
          >
            {/* Feedback */}
            {error && (
              <div
                role="alert"
                className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
              >
                <AlertCircle
                  size={18}
                  className="mt-0.5 shrink-0"
                />
                {error}
              </div>
            )}

            {success && (
              <div
                role="status"
                className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-sm text-green-700"
              >
                <CheckCircle2 size={18} />
                {success}
              </div>
            )}

            {/* Basic Information */}
            <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6">
                <h2 className="text-lg font-bold">
                  The basics
                </h2>

                <p className="mt-1 text-sm text-[#898980]">
                  Give your Bite a name and tell people what to
                  expect.
                </p>
              </div>

              <div className="space-y-5">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Bite title{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    required
                    name="title"
                    type="text"
                    minLength={3}
                    maxLength={150}
                    placeholder="e.g. Sunday Brunch & Conversations"
                    className="w-full rounded-xl border border-[#e8e7e1] bg-[#fdfdfb] px-4 py-3 text-sm outline-none transition placeholder:text-[#aaa99f] focus:border-[#64866a] focus:ring-2 focus:ring-[#64866a]/10"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Description{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    required
                    name="description"
                    rows={5}
                    placeholder="Tell people about your gathering, the atmosphere and what makes it special..."
                    className="w-full resize-y rounded-xl border border-[#e8e7e1] bg-[#fdfdfb] px-4 py-3 text-sm outline-none transition placeholder:text-[#aaa99f] focus:border-[#64866a] focus:ring-2 focus:ring-[#64866a]/10"
                  />

                  <p className="mt-2 text-right text-xs text-[#aaa99f]">
                    Make your description welcoming and informative.
                  </p>
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Category{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {categories.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setCategory(item)}
                        className={`rounded-xl border px-3 py-3 cursor-pointer text-xs font-semibold transition ${
                          category === item
                            ? "border-[#64866a] bg-[#edf3ed] text-[#426b50]"
                            : "border-[#e8e7e1] bg-white text-[#77776e] hover:border-[#a9bca9]"
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Cover Image */}
            <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-5">
                <h2 className="text-lg font-bold">
                  Cover image
                </h2>

                <p className="mt-1 text-sm text-[#898980]">
                  Give your Bite an inviting first impression.
                </p>
              </div>

              <div className="overflow-hidden rounded-xl border border-dashed border-[#d8d8ce] bg-[#fafaf7]">
                {coverImage ? (
                  <div className="relative">
                    <img
                      src={coverImage}
                      alt="Bite cover preview"
                      className="h-56 w-full object-cover"
                    />

                    <button
                      type="button"
                      onClick={() => setCoverImage("")}
                      className="absolute right-3 top-3 rounded-full bg-black/60 p-2 text-white hover:bg-black/80"
                    >
                      <X size={16} />
                    </button>
                  </div>
                ) : (
                  <div className="flex flex-col items-center px-5 py-10 text-center">
                    <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#e9f0e9] text-[#64866a]">
                      <ImagePlus size={23} />
                    </div>

                    <p className="text-sm font-semibold">
                      Add a cover image
                    </p>

                    <p className="mt-2 text-xs text-[#929187]">
                      Paste an image URL to preview your cover.
                    </p>

                    <input
                      type="url"
                      value={coverImage}
                      onChange={(event) =>
                        setCoverImage(event.target.value)
                      }
                      placeholder="https://example.com/image.jpg"
                      className="mt-5 w-full max-w-md rounded-xl border border-[#e8e7e1] bg-white px-4 py-3 text-sm outline-none focus:border-[#64866a]"
                    />
                  </div>
                )}
              </div>
            </section>

            {/* Location */}
            <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6">
                <h2 className="text-lg font-bold">
                  Where is it happening?
                </h2>

                <p className="mt-1 text-sm text-[#898980]">
                  Add the location so guests know where to meet.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold">
                    Venue name
                  </label>

                  <input
                    name="venueName"
                    type="text"
                    placeholder="e.g. The Terrace Garden"
                    className="w-full rounded-xl border border-[#e8e7e1] bg-[#fdfdfb] px-4 py-3 text-sm outline-none focus:border-[#64866a]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold">
                    Street address
                  </label>

                  <input
                    name="address"
                    type="text"
                    placeholder="Enter the venue address"
                    className="w-full rounded-xl border border-[#e8e7e1] bg-[#fdfdfb] px-4 py-3 text-sm outline-none focus:border-[#64866a]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    City{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    required
                    name="city"
                    type="text"
                    placeholder="e.g. Dehradun"
                    className="w-full rounded-xl border border-[#e8e7e1] bg-[#fdfdfb] px-4 py-3 text-sm outline-none focus:border-[#64866a]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Country{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <select
                    value={country}
                    onChange={(event) =>
                      setCountry(event.target.value)
                    }
                    className="w-full rounded-xl border border-[#e8e7e1] bg-[#fdfdfb] px-4 py-3 text-sm outline-none focus:border-[#64866a]"
                  >
                    {countries.map((item) => (
                      <option
                        key={item.code}
                        value={item.name}
                      >
                        {item.name}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </section>

            {/* Date and Capacity */}
            <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-6">
                <h2 className="text-lg font-bold">
                  When is your Bite?
                </h2>

                <p className="mt-1 text-sm text-[#898980]">
                  Choose a date, time and guest capacity.
                </p>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    Start date & time{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    required
                    name="startDate"
                    type="datetime-local"
                    min={minStartDate || undefined}
                    className="w-full rounded-xl border border-[#e8e7e1] bg-[#fdfdfb] px-3 py-3 text-sm outline-none focus:border-[#64866a]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold">
                    End date & time{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <input
                    required
                    name="endDate"
                    type="datetime-local"
                    min={minStartDate || undefined}
                    className="w-full rounded-xl border border-[#e8e7e1] bg-[#fdfdfb] px-3 py-3 text-sm outline-none focus:border-[#64866a]"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold">
                    Maximum participants
                  </label>

                  <div className="relative">
                    <Users
                      size={17}
                      className="absolute left-4 top-1/2 -translate-y-1/2 text-[#929187]"
                    />

                    <input
                      required
                      name="maxParticipants"
                      type="number"
                      min={1}
                      defaultValue={8}
                      className="w-full rounded-xl border border-[#e8e7e1] bg-[#fdfdfb] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#64866a]"
                    />
                  </div>
                </div>

                {/* Price per guest */}
                <div className="sm:col-span-2">
                  <label className="mb-2 block text-sm font-semibold">
                    Price per guest{" "}
                    <span className="text-red-500">*</span>
                  </label>

                  <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-[#64866a]">
                      {currency.symbol}
                    </span>

                    <input
                      required
                      name="price"
                      type="number"
                      min="0"
                      step="0.01"
                      value={price}
                      onChange={(event) =>
                        setPrice(event.target.value)
                      }
                      placeholder="0.00"
                      className="w-full rounded-xl border border-[#e8e7e1] bg-[#fdfdfb] py-3 pl-11 pr-4 text-sm outline-none focus:border-[#64866a]"
                    />
                  </div>

                  <p className="mt-2 text-xs text-[#898980]">
                    Enter 0 for a free Bite. Otherwise, guests pay
                    this amount per person in {currency.code}.
                  </p>
                </div>
              </div>
            </section>

            {/* Requirements */}
            <section className="rounded-2xl border border-black/5 bg-white p-5 shadow-sm sm:p-7">
              <div className="mb-5">
                <h2 className="text-lg font-bold">
                  Anything guests should know?
                </h2>

                <p className="mt-1 text-sm text-[#898980]">
                  Add special instructions or things guests should
                  bring.
                </p>
              </div>

              <textarea
                name="requirements"
                rows={4}
                placeholder="e.g. Bring your favourite homemade dish to share. Please carry a water bottle..."
                className="w-full resize-y rounded-xl border border-[#e8e7e1] bg-[#fdfdfb] px-4 py-3 text-sm outline-none focus:border-[#64866a]"
              />
            </section>

            {/* Form Actions */}
            <div className="flex flex-col-reverse gap-3 sm:flex-row sm:items-center sm:justify-between">
              <Link
                href={isAdmin ? "/adminDashboard/bites" : "/"}
                className="rounded-xl border border-[#e4e3dc] px-6 py-3 text-center text-sm font-semibold text-[#77776e] transition hover:bg-white"
              >
                Cancel
              </Link>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#426b50] px-7 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#426b50]/15 transition hover:bg-[#34583f] disabled:cursor-not-allowed disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2
                      size={17}
                      className="animate-spin"
                    />
                    Creating Bite...
                  </>
                ) : (
                  <>
                    Create Bite
                    <ArrowRight size={17} />
                  </>
                )}
              </button>
            </div>
          </form>

          {/* Sidebar */}
          <aside className="space-y-5 lg:sticky lg:top-8">
            {/* Intro Card */}
            <div className="overflow-hidden rounded-2xl bg-[#426b50] p-6 text-white">
              <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl bg-white/15">
                <Utensils size={21} />
              </div>

              <h3 className="text-xl font-bold">
                Good food. Great company.
              </h3>

              <p className="mt-3 text-sm leading-6 text-white/75">
                A Bite is more than a meal. It is an opportunity to
                meet people, share experiences and create meaningful
                connections.
              </p>

              <div className="mt-6 border-t border-white/15 pt-5">
                {[
                  "Create your own gathering",
                  "Welcome new people",
                  "Make memories together",
                ].map((item) => (
                  <div
                    key={item}
                    className="mt-3 flex items-center gap-3 text-sm text-white/85 first:mt-0"
                  >
                    <CheckCircle2 size={17} />
                    {item}
                  </div>
                ))}
              </div>
            </div>

            {/* Tips */}
            <div className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="font-bold">
                A few things to remember
              </h3>

              <div className="mt-5 space-y-4">
                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf3ed] text-[#64866a]">
                    <Users size={17} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Keep it welcoming
                    </p>

                    <p className="mt-1 text-xs leading-5 text-[#898980]">
                      Make everyone feel comfortable and included.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf3ed] text-[#64866a]">
                    <CalendarDays size={17} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Plan ahead
                    </p>

                    <p className="mt-1 text-xs leading-5 text-[#898980]">
                      Choose accurate dates and timings.
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#edf3ed] text-[#64866a]">
                    <MapPin size={17} />
                  </div>

                  <div>
                    <p className="text-sm font-semibold">
                      Choose a clear location
                    </p>

                    <p className="mt-1 text-xs leading-5 text-[#898980]">
                      Help your guests find the gathering easily.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Cover Tip */}
            <div className="rounded-2xl border border-[#e8e7e1] bg-[#f3f2ed] p-5">
              <div className="flex items-center gap-2 text-sm font-semibold">
                <Camera
                  size={16}
                  className="text-[#64866a]"
                />
                Make your Bite stand out
              </div>

              <p className="mt-2 text-xs leading-5 text-[#898980]">
                Use a beautiful, relevant cover image and a
                descriptive title to help people discover your
                gathering.
              </p>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}
