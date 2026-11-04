
"use client";

import { useState } from "react";
import {
  UserRound,
  Settings2,
  CalendarCheck,
  Bell,
  ShieldCheck,
  CreditCard,
  FileText,
  Save,
  LockKeyhole,
  Mail,
  Phone,
  Globe,
  Clock,
  Users,
  CalendarDays,
  AlertCircle,
  CheckCircle2,
  ChevronRight,
  Camera,
  Eye,
  EyeOff,
} from "lucide-react";
import { COLORS } from "@/lib/colors";

type Section =
  | "general"
  | "profile"
  | "booking"
  | "notifications"
  | "security"
  | "payments"
  | "legal";

const sections = [
  { id: "general", label: "General", description: "Platform configuration", icon: Settings2 },
  { id: "profile", label: "Admin Profile", description: "Your account information", icon: UserRound },
  { id: "booking", label: "Bite & Booking", description: "Manage booking behaviour", icon: CalendarCheck },
  { id: "notifications", label: "Notifications", description: "Manage alerts and updates", icon: Bell },
  { id: "security", label: "Security", description: "Protect your admin account", icon: ShieldCheck },
  { id: "payments", label: "Payments & Pricing", description: "Payment configuration", icon: CreditCard },
  { id: "legal", label: "Legal & Policies", description: "Platform policies", icon: FileText },
] as const;

function SectionHeading({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <div className="mb-6">
      <h2 className="text-lg font-semibold text-gray-900">{title}</h2>
      <p className="mt-1 text-sm text-gray-500">{description}</p>
    </div>
  );
}

function SettingCard({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
      {children}
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  placeholder,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: string;
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-rose-400 focus:ring-4 focus:ring-rose-50"
      />
    </div>
  );
}

function SelectField({
  label,
  value,
  onChange,
  options,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  options: string[];
}) {
  return (
    <div>
      <label className="mb-2 block text-sm font-medium text-gray-700">
        {label}
      </label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-gray-200 bg-white px-4 py-3 text-sm text-gray-900 outline-none focus:border-rose-400 focus:ring-4 focus:ring-rose-50"
      >
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </div>
  );
}

function Toggle({
  label,
  description,
  checked,
  onChange,
}: {
  label: string;
  description: string;
  checked: boolean;
  onChange: (value: boolean) => void;
}) {
  return (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <p className="text-sm font-medium text-gray-800">{label}</p>
        <p className="mt-1 text-xs leading-5 text-gray-500">{description}</p>
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition ${
          checked ? "bg-rose-500" : "bg-gray-200"
        }`}
      >
        <span
          className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition ${
            checked ? "left-6" : "left-1"
          }`}
        />
      </button>
    </div>
  );
}

export default function AdminSettingsPage() {
  const [activeSection, setActiveSection] = useState<Section>("general");
  const [savedMessage, setSavedMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const [general, setGeneral] = useState({
    platformName: "BYOBite",
    supportEmail: "hello@bringyourbite.com",
    supportPhone: "",
    country: "India",
    currency: "INR",
    timezone: "Asia/Kolkata",
    maintenanceMode: false,
  });

  const [profile, setProfile] = useState({
    fullName: "",
    email: "",
    phone: "",
  });

  const [booking, setBooking] = useState({
    minimumAge: "21",
    maximumParticipants: "20",
    allowNewBites: true,
    allowCancellations: true,
    automaticConfirmation: true,
  });

  const [notifications, setNotifications] = useState({
    newUsers: true,
    newBites: true,
    newBookings: true,
    cancellations: true,
    emailAlerts: true,
    pushAlerts: true,
  });

  const [security, setSecurity] = useState({
    twoFactor: false,
    sessionTimeout: "30 minutes",
  });

  const [payments, setPayments] = useState({
    joinPrice: "99",
    hostPrice: "499",
    currency: "INR",
  });

  const [legal, setLegal] = useState({
    terms: "Published",
    privacy: "Published",
    refunds: "Draft",
    guidelines: "Draft",
  });

  const handleSave = (section: string) => {
    // Connect this handler to the corresponding backend API before production.
    setSavedMessage(`${section} settings are ready to be saved.`);
    window.setTimeout(() => setSavedMessage(""), 3000);
  };

  const updateGeneral = (key: keyof typeof general, value: string | boolean) =>
    setGeneral((prev) => ({ ...prev, [key]: value }));

  const updateBooking = (
    key: keyof typeof booking,
    value: string | boolean
  ) => setBooking((prev) => ({ ...prev, [key]: value }));

  const updateNotifications = (
    key: keyof typeof notifications,
    value: boolean
  ) => setNotifications((prev) => ({ ...prev, [key]: value }));

  const activeItem = sections.find((item) => item.id === activeSection)!;

  return (
    <div
  className="min-h-screen p-4 sm:p-6 lg:p-8"
  style={{
    backgroundColor: COLORS.background,
  }}
>
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 text-xs text-gray-400">
            <span>Dashboard</span>
            <ChevronRight size={13} />
            <span className="text-gray-700">Settings</span>
          </div>

          <div className="mt-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Settings
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Manage your BYOBite platform, account and preferences.
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-500">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Platform configuration
            </div>
          </div>
        </div>

        {/* Save message */}
        {savedMessage && (
          <div className="mb-5 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            <CheckCircle2 size={17} />
            {savedMessage}
          </div>
        )}

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          {/* Settings navigation */}
          <aside className="rounded-2xl border border-gray-200 bg-white p-3">
            <p className="px-3 pb-3 pt-2 text-[10px] font-bold uppercase tracking-[0.16em] text-gray-400">
              Settings menu
            </p>

            <div className="flex gap-1 overflow-x-auto lg:flex-col lg:overflow-visible">
              {sections.map((section) => {
                const Icon = section.icon;
                const active = activeSection === section.id;

                return (
                  <button
                    key={section.id}
                    type="button"
                    onClick={() => setActiveSection(section.id)}
                    className={`flex min-w-max items-center gap-3 rounded-xl cursor-pointer px-3 py-3 text-left transition lg:w-full ${
                      active
                        ? "bg-rose-50 text-rose-600"
                        : "text-gray-600 hover:bg-gray-50"
                    }`}
                  >
                    <Icon size={18} />

                    <span className="flex-1">
                      <span className="block text-sm font-semibold">
                        {section.label}
                      </span>
                      <span
                        className={`mt-0.5 hidden text-[11px] lg:block ${
                          active ? "text-rose-400" : "text-gray-400"
                        }`}
                      >
                        {section.description}
                      </span>
                    </span>

                    {active && (
                      <span className="hidden h-1.5 w-1.5 rounded-full bg-rose-500 lg:block" />
                    )}
                  </button>
                );
              })}
            </div>
          </aside>

          {/* Main content */}
          <main className="min-w-0 space-y-5">
            <div className="rounded-2xl border border-gray-200 bg-white p-5 sm:p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-rose-50 text-rose-500">
                  <activeItem.icon size={21} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-gray-900">
                    {activeItem.label}
                  </h2>
                  <p className="text-xs text-gray-500">
                    {activeItem.description}
                  </p>
                </div>
              </div>
            </div>

            {/* GENERAL */}
            {activeSection === "general" && (
              <>
                <SettingCard>
                  <SectionHeading
                    title="General information"
                    description="Basic information about your BYOBite platform."
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Platform name"
                      value={general.platformName}
                      onChange={(v) => updateGeneral("platformName", v)}
                    />
                    <Field
                      label="Support email"
                      value={general.supportEmail}
                      onChange={(v) => updateGeneral("supportEmail", v)}
                      type="email"
                    />
                    <Field
                      label="Support phone"
                      value={general.supportPhone}
                      onChange={(v) => updateGeneral("supportPhone", v)}
                      placeholder="Enter support number"
                    />
                    <SelectField
                      label="Default country"
                      value={general.country}
                      onChange={(v) => updateGeneral("country", v)}
                      options={["India", "Australia", "United Kingdom", "Canada", "Germany", "United States"]}
                    />
                    <SelectField
                      label="Currency"
                      value={general.currency}
                      onChange={(v) => updateGeneral("currency", v)}
                      options={["INR", "USD", "GBP", "EUR", "CAD", "AUD"]}
                    />
                    <SelectField
                      label="Timezone"
                      value={general.timezone}
                      onChange={(v) => updateGeneral("timezone", v)}
                      options={["Asia/Kolkata", "Europe/London", "Europe/Berlin", "America/New_York", "Australia/Sydney"]}
                    />
                  </div>
                </SettingCard>

                <SettingCard>
                  <SectionHeading
                    title="Platform availability"
                    description="Control the availability of your platform."
                  />
                  <Toggle
                    label="Maintenance mode"
                    description="Temporarily restrict platform access while maintenance is in progress."
                    checked={general.maintenanceMode}
                    onChange={(v) => updateGeneral("maintenanceMode", v)}
                  />
                  {general.maintenanceMode && (
                    <div className="mt-2 flex gap-2 rounded-xl bg-amber-50 p-3 text-xs text-amber-700">
                      <AlertCircle size={16} className="shrink-0" />
                      Enabling this in the UI does not activate maintenance mode
                      until the backend is connected.
                    </div>
                  )}
                </SettingCard>
              </>
            )}

            {/* PROFILE */}
            {activeSection === "profile" && (
              <>
                <SettingCard>
                  <SectionHeading
                    title="Profile information"
                    description="Update the information associated with your administrator account."
                  />

                  <div className="mb-6 flex items-center gap-4">
                    <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-rose-50 text-xl font-bold text-rose-500">
                      {profile.fullName
                        ? profile.fullName.charAt(0).toUpperCase()
                        : "A"}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        Profile picture
                      </p>
                      <button
                        type="button"
                        className="mt-1 flex items-center gap-1 text-xs font-medium text-rose-500"
                      >
                        <Camera size={14} /> Change picture
                      </button>
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Full name"
                      value={profile.fullName}
                      onChange={(v) => setProfile((p) => ({ ...p, fullName: v }))}
                      placeholder="Enter your name"
                    />
                    <Field
                      label="Email address"
                      value={profile.email}
                      onChange={(v) => setProfile((p) => ({ ...p, email: v }))}
                      placeholder="Enter your email"
                      type="email"
                    />
                    <Field
                      label="Phone number"
                      value={profile.phone}
                      onChange={(v) => setProfile((p) => ({ ...p, phone: v }))}
                      placeholder="Enter phone number"
                    />
                  </div>
                </SettingCard>

                <SettingCard>
                  <SectionHeading
                    title="Administrator role"
                    description="Your assigned access level."
                  />
                  <div className="flex items-center justify-between rounded-xl bg-gray-50 p-4">
                    <div>
                      <p className="text-sm font-semibold text-gray-800">
                        Administrator
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Role is managed by a Super Admin.
                      </p>
                    </div>
                    <span className="rounded-full bg-rose-50 px-3 py-1 text-xs font-semibold text-rose-600">
                      Admin
                    </span>
                  </div>
                </SettingCard>
              </>
            )}

            {/* BOOKING */}
            {activeSection === "booking" && (
              <>
                <SettingCard>
                  <SectionHeading
                    title="Booking configuration"
                    description="Set the default rules for creating and joining Bites."
                  />

                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Minimum participant age"
                      value={booking.minimumAge}
                      onChange={(v) => updateBooking("minimumAge", v)}
                      type="number"
                    />
                    <Field
                      label="Maximum participants per Bite"
                      value={booking.maximumParticipants}
                      onChange={(v) => updateBooking("maximumParticipants", v)}
                      type="number"
                    />
                  </div>

                  <div className="mt-5 divide-y divide-gray-100">
                    <Toggle
                      label="Allow new Bite submissions"
                      description="Allow hosts to create and submit new Bites."
                      checked={booking.allowNewBites}
                      onChange={(v) => updateBooking("allowNewBites", v)}
                    />
                    <Toggle
                      label="Allow booking cancellations"
                      description="Allow participants to cancel their bookings."
                      checked={booking.allowCancellations}
                      onChange={(v) => updateBooking("allowCancellations", v)}
                    />
                    <Toggle
                      label="Automatic booking confirmation"
                      description="Confirm bookings automatically without requiring host approval."
                      checked={booking.automaticConfirmation}
                      onChange={(v) => updateBooking("automaticConfirmation", v)}
                    />
                  </div>
                </SettingCard>
              </>
            )}

            {/* NOTIFICATIONS */}
            {activeSection === "notifications" && (
              <SettingCard>
                <SectionHeading
                  title="Notification preferences"
                  description="Choose which platform activities should trigger admin alerts."
                />

                <div className="divide-y divide-gray-100">
                  <Toggle
                    label="New user registrations"
                    description="Receive an alert when someone creates an account."
                    checked={notifications.newUsers}
                    onChange={(v) => updateNotifications("newUsers", v)}
                  />
                  <Toggle
                    label="New Bite submissions"
                    description="Get notified when a host creates a new Bite."
                    checked={notifications.newBites}
                    onChange={(v) => updateNotifications("newBites", v)}
                  />
                  <Toggle
                    label="New bookings"
                    description="Receive updates when a participant books a Bite."
                    checked={notifications.newBookings}
                    onChange={(v) => updateNotifications("newBookings", v)}
                  />
                  <Toggle
                    label="Booking cancellations"
                    description="Get notified when a booking is cancelled."
                    checked={notifications.cancellations}
                    onChange={(v) => updateNotifications("cancellations", v)}
                  />
                  <Toggle
                    label="Email notifications"
                    description="Receive selected admin alerts by email."
                    checked={notifications.emailAlerts}
                    onChange={(v) => updateNotifications("emailAlerts", v)}
                  />
                  <Toggle
                    label="Push notifications"
                    description="Receive selected alerts through push notifications."
                    checked={notifications.pushAlerts}
                    onChange={(v) => updateNotifications("pushAlerts", v)}
                  />
                </div>
              </SettingCard>
            )}

            {/* SECURITY */}
            {activeSection === "security" && (
              <>
                <SettingCard>
                  <SectionHeading
                    title="Account security"
                    description="Manage your password and account protection."
                  />

                  <div className="space-y-5">
                    <div>
                      <label className="mb-2 block text-sm font-medium text-gray-700">
                        Current password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? "text" : "password"}
                          placeholder="Enter current password"
                          className="w-full rounded-xl border border-gray-200 px-4 py-3 pr-12 text-sm outline-none focus:border-rose-400 focus:ring-4 focus:ring-rose-50"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                          aria-label="Toggle password visibility"
                        >
                          {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                        </button>
                      </div>
                    </div>

                    <Field
                      label="New password"
                      value=""
                      onChange={() => {}}
                      placeholder="Enter new password"
                      type="password"
                    />
                    <Field
                      label="Confirm new password"
                      value=""
                      onChange={() => {}}
                      placeholder="Confirm new password"
                      type="password"
                    />
                  </div>
                </SettingCard>

                <SettingCard>
                  <SectionHeading
                    title="Additional protection"
                    description="Configure extra protection for admin access."
                  />
                  <Toggle
                    label="Two-factor authentication"
                    description="Require an additional verification step when signing in."
                    checked={security.twoFactor}
                    onChange={(v) => setSecurity((p) => ({ ...p, twoFactor: v }))}
                  />
                  <div className="mt-4 border-t border-gray-100 pt-5">
                    <SelectField
                      label="Session timeout"
                      value={security.sessionTimeout}
                      onChange={(v) => setSecurity((p) => ({ ...p, sessionTimeout: v }))}
                      options={["15 minutes", "30 minutes", "1 hour", "4 hours", "8 hours"]}
                    />
                  </div>
                </SettingCard>

                <SettingCard>
                  <SectionHeading
                    title="Login activity"
                    description="Review account access and active sessions."
                  />
                  <div className="flex items-center justify-between gap-3 rounded-xl bg-gray-50 p-4">
                    <div className="flex items-center gap-3">
                      <LockKeyhole size={19} className="text-gray-500" />
                      <div>
                        <p className="text-sm font-medium text-gray-800">
                          Active sessions
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Session management will be available after backend integration.
                        </p>
                      </div>
                    </div>
                  </div>
                </SettingCard>
              </>
            )}

            {/* PAYMENTS */}
            {activeSection === "payments" && (
              <>
                <SettingCard>
                  <SectionHeading
                    title="Payment gateway"
                    description="Payment gateway configuration for BYOBite."
                  />
                  <div className="flex items-center justify-between rounded-xl border border-gray-200 p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-50 text-blue-600">
                        <CreditCard size={21} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-gray-800">
                          Razorpay
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                          Payment gateway integration
                        </p>
                      </div>
                    </div>
                    <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700">
                      Not connected
                    </span>
                  </div>
                  <p className="mt-4 text-xs leading-5 text-gray-500">
                    Connect and configure Razorpay through secure backend
                    environment variables. Do not expose secret keys in this page.
                  </p>
                </SettingCard>

                <SettingCard>
                  <SectionHeading
                    title="Platform pricing"
                    description="Proposed pricing values. These are not yet connected to checkout."
                  />
                  <div className="grid gap-5 sm:grid-cols-2">
                    <Field
                      label="Join a Bite price (₹)"
                      value={payments.joinPrice}
                      onChange={(v) => setPayments((p) => ({ ...p, joinPrice: v }))}
                      type="number"
                    />
                    <Field
                      label="Host a Bite listing fee (₹)"
                      value={payments.hostPrice}
                      onChange={(v) => setPayments((p) => ({ ...p, hostPrice: v }))}
                      type="number"
                    />
                  </div>
                </SettingCard>
              </>
            )}

            {/* LEGAL */}
            {activeSection === "legal" && (
              <SettingCard>
                <SectionHeading
                  title="Legal documents"
                  description="Manage the policies and guidelines presented to users."
                />

                {(
                  [
                    ["Terms & Conditions", "terms"],
                    ["Privacy Policy", "privacy"],
                    ["Cancellation & Refund Policy", "refunds"],
                    ["Community Guidelines", "guidelines"],
                  ] as const
                ).map(([label, key]) => (
                  <div
                    key={key}
                    className="flex flex-col justify-between gap-3 border-b border-gray-100 py-4 last:border-0 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gray-50 text-gray-500">
                        <FileText size={17} />
                      </div>
                      <p className="text-sm font-medium text-gray-800">
                        {label}
                      </p>
                    </div>

                    <div className="flex items-center gap-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          legal[key] === "Published"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        {legal[key]}
                      </span>
                      <button
                        type="button"
                        className="text-xs font-semibold text-rose-500 hover:text-rose-600"
                      >
                        Manage
                      </button>
                    </div>
                  </div>
                ))}
              </SettingCard>
            )}

            {/* Footer actions */}
            <div className="flex flex-col-reverse items-stretch justify-between gap-3 sm:flex-row sm:items-center">
              <p className="text-xs text-gray-400">
                Changes should be saved before leaving this section.
              </p>

              <button
                type="button"
                onClick={() => handleSave(activeItem.label)}
                className="flex items-center justify-center gap-2 rounded-xl bg-rose-500 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-600"
              >
                <Save size={16} />
                Save Changes
              </button>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
