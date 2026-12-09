"use client";

import { useRef, useState, type FormEvent } from "react";
import {
  HOLIDAY_PROMO,
  MASSAGE_PACKAGES,
  TREATMENT_OPTIONS,
} from "@/lib/site-data";

type FieldName =
  | "customerName"
  | "replyNumber"
  | "city"
  | "location"
  | "preferredDate"
  | "preferredTime"
  | "treatment"
  | "packageId"
  | "bookingType"
  | "promoBonus"
  | "therapistCount";

type FieldErrors = Partial<Record<FieldName, string>>;
type SubmissionStatus = "idle" | "sending" | "success" | "error";

function getLocalDateString() {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Asia/Manila",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).formatToParts(new Date());
  const values = Object.fromEntries(
    parts.map(({ type, value }) => [type, value]),
  );
  return `${values.year}-${values.month}-${values.day}`;
}

export default function BookingRequestForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [selectedBookingType, setSelectedBookingType] = useState("standard");
  const [submissionStatus, setSubmissionStatus] =
    useState<SubmissionStatus>("idle");
  const [statusMessage, setStatusMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const customerName = String(formData.get("customerName") ?? "").trim();
    const replyNumber = String(formData.get("replyNumber") ?? "").trim();
    const city = String(formData.get("city") ?? "").trim();
    const location = String(formData.get("location") ?? "").trim();
    const preferredDate = String(formData.get("preferredDate") ?? "");
    const preferredTime = String(formData.get("preferredTime") ?? "");
    const treatment = String(formData.get("treatment") ?? "");
    const packageId = String(formData.get("packageId") ?? "");
    const bookingType = String(formData.get("bookingType") ?? "standard");
    const promoBonus = String(formData.get("promoBonus") ?? "");
    const therapistCount = String(formData.get("therapistCount") ?? "");
    const notes = String(formData.get("notes") ?? "").trim();
    const companyWebsite = String(formData.get("companyWebsite") ?? "");

    const nextErrors: FieldErrors = {};
    if (!customerName) nextErrors.customerName = "Enter your name.";
    if (!/^[+()\d\s.-]{7,40}$/.test(replyNumber)) {
      nextErrors.replyNumber = "Enter a valid number we can call or text.";
    }
    if (!city) nextErrors.city = "Enter your neighborhood or service city.";
    if (!location) nextErrors.location = "Enter a street address, hotel, or condo.";
    if (!preferredDate) {
      nextErrors.preferredDate = "Choose your preferred date.";
    } else if (preferredDate < getLocalDateString()) {
      nextErrors.preferredDate = "Choose today or a future date.";
    }
    if (!preferredTime) {
      nextErrors.preferredTime = "Choose your preferred time.";
    } else if (
      bookingType === "holiday" &&
      (preferredTime < "14:00" || preferredTime > "18:00")
    ) {
      nextErrors.preferredTime =
        "The holiday promo is available from 2:00 PM to 6:00 PM only.";
    }
    if (bookingType === "package" && !packageId) {
      nextErrors.packageId = "Choose a package.";
    } else if (bookingType !== "package" && !treatment) {
      nextErrors.treatment = "Choose a massage treatment.";
    }
    if (bookingType === "holiday" && !promoBonus) {
      nextErrors.promoBonus = "Choose one free holiday bonus.";
    }
    if (
      !/^[1-9]\d*$/.test(therapistCount) ||
      Number(therapistCount) > 100
    ) {
      nextErrors.therapistCount = "Enter a number from 1 to 100 therapists.";
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setSubmissionStatus("idle");
      setStatusMessage("");
      const firstInvalidField = Object.keys(nextErrors)[0];
      formRef.current
        ?.querySelector<HTMLElement>(`[name="${firstInvalidField}"]`)
        ?.focus();
      return;
    }

    setSubmissionStatus("sending");
    setStatusMessage("");

    try {
      const apiBaseUrl = (
        process.env.NEXT_PUBLIC_API_URL || "https://cms.kuyacares.com/api"
      ).replace(/\/+$/, "");
      const response = await fetch(`${apiBaseUrl}/spa-central/booking-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          customerName,
          replyNumber,
          city,
          location,
          preferredDate,
          preferredTime,
          treatment: treatment || undefined,
          packageId: packageId || undefined,
          bookingType,
          promoBonus,
          therapistCount: Number(therapistCount),
          notes,
          companyWebsite,
        }),
      });
      const result = (await response.json().catch(() => null)) as
        | { error?: string; success?: boolean }
        | null;

      if (!response.ok || !result?.success) {
        throw new Error(
          result?.error ||
            "We could not send your request right now. Please call or text us instead.",
        );
      }

      setSubmissionStatus("success");
      setStatusMessage(
        "Your request has been sent. We’ll contact you to confirm availability and details. This is not a confirmed appointment.",
      );
    } catch (error) {
      setSubmissionStatus("error");
      setStatusMessage(
        error instanceof Error
          ? error.message
          : "We could not send your request right now. Please call or text us instead.",
      );
    }
  }

  function getFieldProps(name: FieldName) {
    const error = errors[name];
    return {
      "aria-invalid": Boolean(error),
      "aria-describedby": error ? `${name}-error` : undefined,
    };
  }

  return (
    <section className="booking-form" aria-labelledby="booking-form-title">
      <h2 className="booking-form__title" id="booking-form-title">
        Request a massage
      </h2>
      <p className="booking-form__intro">
        Share your details and preferred appointment. Your request will be sent
        directly to our team by email. A 2-hour minimum applies per therapist.
      </p>

      <form
        className="booking-form__form"
        ref={formRef}
        onSubmit={handleSubmit}
        onChange={() => {
          setSubmissionStatus("idle");
          setStatusMessage("");
        }}
        noValidate
      >
        <label className="booking-form__honeypot" aria-hidden="true">
          <span>Leave this field empty</span>
          <input
            name="companyWebsite"
            type="text"
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
        <div className="booking-form__field">
          <label className="booking-form__label" htmlFor="booking-customer-name">
            Your name <span aria-hidden="true">*</span>
          </label>
          <input
            className="booking-form__input"
            id="booking-customer-name"
            name="customerName"
            type="text"
            autoComplete="name"
            maxLength={100}
            required
            {...getFieldProps("customerName")}
          />
          {errors.customerName && (
            <p className="booking-form__error" id="customerName-error">
              {errors.customerName}
            </p>
          )}
        </div>

        <div className="booking-form__field">
          <label className="booking-form__label" htmlFor="booking-reply-number">
            Reply or call number <span aria-hidden="true">*</span>
          </label>
          <input
            className="booking-form__input"
            id="booking-reply-number"
            name="replyNumber"
            type="tel"
            autoComplete="tel"
            maxLength={40}
            required
            {...getFieldProps("replyNumber")}
          />
          {errors.replyNumber && (
            <p className="booking-form__error" id="replyNumber-error">
              {errors.replyNumber}
            </p>
          )}
        </div>

        <div className="booking-form__field">
          <label className="booking-form__label" htmlFor="booking-city">
            Neighborhood or service city <span aria-hidden="true">*</span>
          </label>
          <input
            className="booking-form__input"
            id="booking-city"
            name="city"
            type="text"
            autoComplete="address-level2"
            maxLength={100}
            required
            {...getFieldProps("city")}
          />
          {errors.city && (
            <p className="booking-form__error" id="city-error">
              {errors.city}
            </p>
          )}
        </div>

        <div className="booking-form__field">
          <label className="booking-form__label" htmlFor="booking-location">
            Street address, hotel, or condo <span aria-hidden="true">*</span>
          </label>
          <input
            className="booking-form__input"
            id="booking-location"
            name="location"
            type="text"
            autoComplete="street-address"
            maxLength={300}
            required
            {...getFieldProps("location")}
          />
          {errors.location && (
            <p className="booking-form__error" id="location-error">
              {errors.location}
            </p>
          )}
        </div>

        <div className="booking-form__field">
          <label className="booking-form__label" htmlFor="booking-date">
            Preferred date <span aria-hidden="true">*</span>
          </label>
          <input
            className="booking-form__input"
            id="booking-date"
            name="preferredDate"
            type="date"
            min={getLocalDateString()}
            required
            {...getFieldProps("preferredDate")}
          />
          {errors.preferredDate && (
            <p className="booking-form__error" id="preferredDate-error">
              {errors.preferredDate}
            </p>
          )}
        </div>

        <div className="booking-form__field">
          <label className="booking-form__label" htmlFor="booking-time">
            Preferred time (Philippine time) <span aria-hidden="true">*</span>
          </label>
          <input
            className="booking-form__input"
            id="booking-time"
            name="preferredTime"
            type="time"
            min={selectedBookingType === "holiday" ? "14:00" : undefined}
            max={selectedBookingType === "holiday" ? "18:00" : undefined}
            required
            {...getFieldProps("preferredTime")}
          />
          {errors.preferredTime && (
            <p className="booking-form__error" id="preferredTime-error">
              {errors.preferredTime}
            </p>
          )}
        </div>

        <div className="booking-form__field">
          {selectedBookingType === "package" ? (
            <>
              <label className="booking-form__label" htmlFor="booking-package">
                Massage package <span aria-hidden="true">*</span>
              </label>
              <select
                className="booking-form__select"
                id="booking-package"
                name="packageId"
                defaultValue=""
                required
                {...getFieldProps("packageId")}
              >
                <option value="" disabled>
                  Select a package
                </option>
                {MASSAGE_PACKAGES.map((massagePackage) => (
                  <option key={massagePackage.id} value={massagePackage.id}>
                    {massagePackage.name} · {massagePackage.duration} · ₱
                    {massagePackage.price.toLocaleString("en-PH")}
                  </option>
                ))}
              </select>
              {errors.packageId && (
                <p className="booking-form__error" id="packageId-error">
                  {errors.packageId}
                </p>
              )}
              <p className="booking-form__help">
                Package 1 is listed as 1 hour, while the flyer also states a
                2-hour minimum per therapist. Confirm its availability with us.
              </p>
            </>
          ) : (
            <>
              <label className="booking-form__label" htmlFor="booking-treatment">
                Massage treatment <span aria-hidden="true">*</span>
              </label>
              <select
                className="booking-form__select"
                id="booking-treatment"
                name="treatment"
                defaultValue=""
                required
                {...getFieldProps("treatment")}
              >
                <option value="" disabled>
                  Select a treatment
                </option>
                {TREATMENT_OPTIONS.map((treatmentOption) => (
                  <option key={treatmentOption} value={treatmentOption}>
                    {treatmentOption}
                  </option>
                ))}
              </select>
              {errors.treatment && (
                <p className="booking-form__error" id="treatment-error">
                  {errors.treatment}
                </p>
              )}
            </>
          )}
        </div>

        <div className="booking-form__field">
          <label className="booking-form__label" htmlFor="booking-therapist-count">
            Number of therapists <span aria-hidden="true">*</span>
          </label>
          <input
            className="booking-form__input"
            id="booking-therapist-count"
            name="therapistCount"
            type="number"
            min="1"
            max="100"
            step="1"
            inputMode="numeric"
            required
            {...getFieldProps("therapistCount")}
          />
          {errors.therapistCount && (
            <p className="booking-form__error" id="therapistCount-error">
              {errors.therapistCount}
            </p>
          )}
        </div>

        <div className="booking-form__field">
          <label className="booking-form__label" htmlFor="booking-type">
            Appointment type
          </label>
          <select
            className="booking-form__select"
            id="booking-type"
            name="bookingType"
            defaultValue="standard"
            onChange={(event) => {
              setSelectedBookingType(event.target.value);
              setErrors((current) => ({
                ...current,
                promoBonus: undefined,
                packageId: undefined,
                treatment: undefined,
              }));
            }}
          >
            <option value="standard">Standard appointment</option>
            <option value="package">Massage package</option>
            <option value="holiday">
              Holiday promo · {HOLIDAY_PROMO.duration} for {HOLIDAY_PROMO.price}
            </option>
          </select>
          {selectedBookingType === "holiday" && (
            <p className="booking-form__help">
              Holiday promo is available {HOLIDAY_PROMO.hours} only, subject to
              confirmation.
            </p>
          )}
        </div>

        <fieldset
          className="booking-form__fieldset booking-form__promo-bonus"
          hidden={selectedBookingType !== "holiday"}
          aria-describedby={errors.promoBonus ? "promoBonus-error" : undefined}
        >
          <legend className="booking-form__legend">
            Free holiday bonus <span>(choose one if booking the promo)</span>
          </legend>
          {HOLIDAY_PROMO.bonuses.map((bonus) => (
            <label className="booking-form__choice" key={bonus}>
              <input
                className="booking-form__radio"
                type="radio"
                name="promoBonus"
                value={bonus}
                aria-invalid={Boolean(errors.promoBonus)}
                aria-describedby={errors.promoBonus ? "promoBonus-error" : undefined}
              />
              {bonus}
            </label>
          ))}
          {errors.promoBonus && (
            <p className="booking-form__error" id="promoBonus-error">
              {errors.promoBonus}
            </p>
          )}
        </fieldset>

        <div className="booking-form__field">
          <label className="booking-form__label" htmlFor="booking-notes">
            Optional notes
          </label>
          <textarea
            className="booking-form__textarea"
            id="booking-notes"
            name="notes"
            rows={4}
            maxLength={500}
          />
        </div>

        <p className="booking-form__privacy">
          By submitting, you agree to share these details with Spa Central
          Massage to respond to your request. See our{" "}
          <a href="/privacy-policy">privacy notice</a>.
        </p>

        <button
          className="booking-form__submit"
          type="submit"
          disabled={submissionStatus === "sending"}
        >
          {submissionStatus === "sending" ? "Sending request…" : "Send booking request"}
        </button>
      </form>

      {statusMessage && (
        <p
          className={`booking-form__status booking-form__status--${submissionStatus}`}
          role={submissionStatus === "error" ? "alert" : "status"}
          aria-live={submissionStatus === "error" ? "assertive" : "polite"}
        >
          {statusMessage}
        </p>
      )}
    </section>
  );
}
