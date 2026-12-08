export const SITE_NAME = "Spa Central Massage";
export const ALTERNATE_NAME = "Central Massage and Spa";

export const PHONE_CONTACTS = [
  { display: "0906 068 8100", international: "+639060688100" },
  { display: "0915 311 0927", international: "+639153110927" },
  { display: "0966 961 0289", international: "+639669610289" },
] as const;

export const SERVICE_AREAS = [
  "Taguig",
  "Pasay",
  "Makati",
  "Pasig",
  "Mandaluyong",
  "Manila",
  "San Juan",
  "Parañaque",
] as const;

export const MASSAGE_STYLES = [
  "Full Body Massage",
  "Swedish Massage",
  "Shiatsu Massage",
  "Thai Massage",
  "Sports Massage",
  "Prenatal Massage",
  "Kids Massage",
  "Twin / Couples Massage",
  "Combination Massage",
] as const;

export const ADDITIONAL_TREATMENTS = [
  "Body Scrub",
  "Ventosa / Cupping Massage",
  "Ear Candling",
] as const;

export const HOLIDAY_PROMO = {
  title: "Your Holiday Gift of Relaxation!",
  price: "₱799",
  duration: "2 hours",
  hours: "2:00 PM–6:00 PM",
  bonuses: ["Ventosa / Cupping Massage", "Ear Candling"],
} as const;

export const SERVICE_STEPS = [
  {
    title: "Choose your treatment",
    description:
      "Pick a massage style or add-on that suits your appointment.",
  },
  {
    title: "Get in touch",
    description:
      "Call or text us with your treatment and preferred appointment details.",
  },
  {
    title: "Share your location",
    description:
      "Tell us your city, home, condo or hotel, preferred schedule, and therapist count.",
  },
  {
    title: "Confirm the details",
    description:
      "We will confirm availability and the booking details with you before dispatch.",
  },
  {
    title: "Relax where you are",
    description:
      "Your professional massage appointment takes place at your confirmed location.",
  },
] as const;
