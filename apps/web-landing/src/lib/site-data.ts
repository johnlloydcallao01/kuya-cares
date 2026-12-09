export const SITE_NAME = "Spa Central Massage";
export const ALTERNATE_NAME = "Central Massage and Spa";

export const PHONE_CONTACTS = [
  { display: "0906 066 8100", international: "+639060668100" },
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
  "Foot Reflexology",
  "Kids Massage",
  "Shiatsu Massage",
  "Swedish Massage",
  "Thai Massage",
  "Sports/Deep Tissue Massage",
  "Prenatal/Pregnant Massage",
  "Combination Massage",
  "Twin Massage (Four Hands Massage)",
] as const;

export const HOURLY_SERVICES = [
  ...MASSAGE_STYLES,
  "Ear Candling",
  "Ventosa Massage",
] as const;

export const ADDITIONAL_TREATMENTS = ["Body Scrub"] as const;

export const TREATMENT_OPTIONS = [
  ...HOURLY_SERVICES,
  ...ADDITIONAL_TREATMENTS,
] as const;

export const HOURLY_SERVICE_RATE = 450;

export const MASSAGE_PACKAGES = [
  {
    id: "package-1",
    name: "Package 1",
    duration: "1 hour",
    description: "Massage with Ear Candling",
    includes: ["Ear Candling"],
    price: 750,
  },
  {
    id: "package-2",
    name: "Package 2",
    duration: "2 hours",
    description: "Massage with Ventosa",
    includes: ["Ventosa"],
    price: 950,
  },
  {
    id: "package-3",
    name: "Package 3",
    duration: "2 hours",
    description: "Massage with Body Scrub",
    includes: ["Body Scrub"],
    price: 1250,
  },
  {
    id: "package-4",
    name: "Package 4",
    duration: "2 hours",
    description: "Massage with Ear Candling and Ventosa",
    includes: ["Ear Candling", "Ventosa"],
    price: 1049,
  },
] as const;

export const HOLIDAY_PROMO = {
  title: "Your Holiday Gift of Relaxation!",
  price: "₱799",
  duration: "2 hours",
  hours: "2:00 PM–6:00 PM",
  bonuses: ["Ventosa Massage", "Ear Candling"],
} as const;

export const SERVICE_STEPS = [
  {
    title: "Choose your treatment",
    description:
      "Pick a massage style, listed treatment or package that suits your appointment.",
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
