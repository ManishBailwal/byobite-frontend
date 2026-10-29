
"use client";

import {
  Search,
  SlidersHorizontal,
  MapPin,
  Globe2,
} from "lucide-react";

import { COLORS } from "@/lib/colors";

type BiteSearchBarProps = {
  search: string;
  onSearchChange: (value: string) => void;
  sort: string;
  onSortChange: (value: string) => void;
  country: string;
  onCountryChange: (value: string) => void;
  city: string;
  onCityChange: (value: string) => void;
  countries: string[];
  cities: string[];
};

export default function BiteSearchBar({
  search,
  onSearchChange,
  sort,
  onSortChange,
  country,
  onCountryChange,
  city,
  onCityChange,
  countries,
  cities,
}: BiteSearchBarProps) {
  const selectClass =
    "w-full min-w-0 cursor-pointer bg-transparent text-sm outline-none";

  return (
    <div className="mt-7 grid grid-cols-1 items-stretch gap-4 lg:grid-cols-[minmax(0,1fr)_auto]">
      {/* Search box */}
      <div
        className="flex min-w-0 items-center gap-3 rounded-2xl border p-4 sm:p-5"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.border,
          boxShadow: `0 8px 25px ${COLORS.shadow}`,
        }}
      >
        <Search
          size={21}
          color={COLORS.primary}
          className="shrink-0"
        />

        <input
          value={search}
          onChange={(event) =>
            onSearchChange(event.target.value)
          }
          placeholder="Search gatherings, hosts, or locations..."
          aria-label="Search gatherings"
          className="w-full min-w-0 bg-transparent text-sm outline-none placeholder:opacity-60"
          style={{ color: COLORS.text }}
        />
      </div>

      {/* Separate filters box on the right */}
      <div
        className="grid grid-cols-1 gap-3 rounded-2xl border p-3 sm:grid-cols-3 lg:flex lg:items-center"
        style={{
          backgroundColor: COLORS.surface,
          borderColor: COLORS.border,
          boxShadow: `0 8px 25px ${COLORS.shadow}`,
        }}
      >
        {/* Country filter */}
        <label
          className="flex min-w-0 items-center gap-2 rounded-xl border px-3 py-3 lg:w-40"
          style={{ borderColor: COLORS.border }}
        >
          <Globe2
            size={18}
            color={COLORS.primary}
            className="shrink-0"
          />

          <select
            value={country}
            onChange={(event) =>
              onCountryChange(event.target.value)
            }
            aria-label="Filter by country"
            className={selectClass}
            style={{ color: COLORS.text }}
          >
            <option value="">All countries</option>

            {countries.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        {/* City filter */}
        <label
          className="flex min-w-0 items-center gap-2 rounded-xl border px-3 py-3 lg:w-36"
          style={{ borderColor: COLORS.border }}
        >
          <MapPin
            size={18}
            color={COLORS.primary}
            className="shrink-0"
          />

          <select
            value={city}
            onChange={(event) =>
              onCityChange(event.target.value)
            }
            aria-label="Filter by city"
            className={selectClass}
            style={{ color: COLORS.text }}
          >
            <option value="">All cities</option>

            {cities.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>

        {/* Sort filter */}
        <label
          className="flex min-w-0 items-center gap-2 rounded-xl border px-3 py-3 lg:w-40"
          style={{ borderColor: COLORS.border }}
        >
          <SlidersHorizontal
            size={17}
            color={COLORS.primary}
            className="shrink-0"
          />

          <select
            value={sort}
            onChange={(event) =>
              onSortChange(event.target.value)
            }
            aria-label="Sort gatherings"
            className={selectClass}
            style={{ color: COLORS.text }}
          >
            <option value="upcoming">Upcoming</option>
            <option value="popular">Most popular</option>
            <option value="spots">Most space</option>
          </select>
        </label>
      </div>
    </div>
  );
}
