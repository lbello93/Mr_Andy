import { CalendarDays, Clock, MapPin, Home, Trees } from "lucide-react";

import { getMinEventDate } from "../eventDate";

const formatDate = (iso) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
  });

const SETTINGS = [
  { value: "Indoor", icon: Home },
  { value: "Outdoor", icon: Trees },
];

const label = "mb-3 block text-[15px] font-semibold text-ink";
const field =
  "h-[72px] w-full rounded-xl border-2 border-line bg-white pl-[60px] pr-6 text-left text-[16px] text-ink shadow-soft outline-none transition-all duration-[250ms] hover:border-rose-light focus:border-rose-light focus:shadow-[0_0_0_4px_rgba(235,67,109,0.12)]";
const pickerFix =
  "cursor-pointer [appearance:none] [-webkit-appearance:none] [&::-webkit-calendar-picker-indicator]:absolute [&::-webkit-calendar-picker-indicator]:right-5 [&::-webkit-calendar-picker-indicator]:h-6 [&::-webkit-calendar-picker-indicator]:w-6 [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-0 [&::-webkit-date-and-time-value]:text-left [&::-webkit-date-and-time-value]:min-h-[1.2em]";
const icon =
  "pointer-events-none absolute left-[22px] top-1/2 -translate-y-1/2 text-brand";
const errorText = "mt-2 text-[13px] font-medium text-brand";

const openPicker = (e) => {
  try {
    e.currentTarget.showPicker?.();
  } catch {
    /* blocked */
  }
};

export default function Step3({ formData, setFormData }) {
  const minDate = getMinEventDate();
  const set = (key) => (e) =>
    setFormData((prev) => ({ ...prev, [key]: e.target.value }));

  const dateTooSoon = Boolean(formData.date) && formData.date < minDate;
  const zip = formData.zip || "";
  const zipInvalid = zip.length > 0 && !/^\d{5}$/.test(zip);

  return (
    <>
      <div className="mb-4">
        <h1 className="font-serif text-[32px] font-bold leading-[42px] text-ink">
          When and where is
          <br />
          your big day?
        </h1>
        <p className="mt-2 text-muted">
          Pick a date at least 4 days from today ({formatDate(minDate)} or later).
        </p>
      </div>

      <div className="grid w-full grid-cols-2 gap-4 max-[768px]:grid-cols-1">
        {/* Date */}
        <div>
          <label htmlFor="event-date" className={label}>
            Event Date
          </label>
          <div className="relative w-full">
            <CalendarDays size={22} aria-hidden="true" className={icon} />
            <input
              id="event-date"
              type="date"
              min={minDate}
              required
              aria-invalid={dateTooSoon ? "true" : undefined}
              aria-describedby={dateTooSoon ? "event-date-error" : undefined}
              value={formData.date || ""}
              onClick={openPicker}
              onChange={set("date")}
              className={`${field} ${pickerFix}`}
            />
          </div>
          {dateTooSoon && (
            <p id="event-date-error" className={errorText}>
              Please choose {formatDate(minDate)} or later.
            </p>
          )}
        </div>

        {/* Time */}
        <div>
          <label htmlFor="event-time" className={label}>
            Start Time
          </label>
          <div className="relative w-full">
            <Clock size={22} aria-hidden="true" className={icon} />
            <input
              id="event-time"
              type="time"
              step={900}
              required
              value={formData.time || ""}
              onClick={openPicker}
              onChange={set("time")}
              className={`${field} ${pickerFix}`}
            />
          </div>
        </div>
      </div>

      {/* Venue ZIP */}
      <div className="w-full">
        <label htmlFor="venue-zip" className={label}>
          Venue ZIP Code
        </label>
        <div className="relative w-full">
          <MapPin size={22} aria-hidden="true" className={icon} />
          <input
            id="venue-zip"
            type="text"
            inputMode="numeric"
            autoComplete="postal-code"
            maxLength={5}
            placeholder="e.g. 77002"
            required
            aria-invalid={zipInvalid ? "true" : undefined}
            aria-describedby={zipInvalid ? "venue-zip-error" : undefined}
            value={zip}
            onChange={(e) =>
              setFormData((prev) => ({
                ...prev,
                zip: e.target.value.replace(/\D/g, "").slice(0, 5),
              }))
            }
            className={`${field} placeholder:text-[#6b6b6b]`}
          />
        </div>
        {zipInvalid && (
          <p id="venue-zip-error" className={errorText}>
            Please enter a 5-digit ZIP code.
          </p>
        )}
      </div>

      {/* Indoor / Outdoor */}
      <fieldset className="w-full">
        <legend className={label}>Is the venue indoor or outdoor?</legend>
        <div className="grid grid-cols-2 gap-4">
          {SETTINGS.map(({ value, icon: Icon }) => {
            const active = formData.setting === value;
            return (
              <label
                key={value}
                className={`flex h-[72px] cursor-pointer items-center justify-center gap-3 rounded-xl border-2 bg-white text-[16px] font-medium shadow-soft transition-all duration-[250ms] hover:-translate-y-0.5 hover:border-rose-light has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[3px] has-[:focus-visible]:outline-brand ${
                  active ? "border-rose-light bg-blush text-brand" : "border-line text-ink"
                }`}
              >
                <input
                  type="radio"
                  name="venue-setting"
                  value={value}
                  checked={active}
                  onChange={set("setting")}
                  className="sr-only"
                />
                <Icon size={20} aria-hidden="true" />
                {value}
              </label>
            );
          })}
        </div>
      </fieldset>
    </>
  );
}
