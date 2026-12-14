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

export const LOCAL_SERVICE_PAGES = [
  {
    slug: "home-service-massage-makati",
    city: "Makati City",
    eyebrow: "HOME, CONDO & HOTEL MASSAGE · MAKATI",
    title: "Home service massage in Makati City.",
    intro:
      "Arrange a professional massage at your Makati home, condominium or hotel. Share your exact address and preferred schedule so we can confirm current availability.",
    titleTag: "Home Service Massage in Makati City | Spa Central Massage",
    description:
      "Book home service massage in Makati City, including condo and hotel appointments. Swedish and Shiatsu options from ₱450 per hour; confirm your address and availability.",
    locationHeading: "Massage appointments across Makati",
    locationDetails:
      "If you are in Legazpi Village, Salcedo Village or another part of Makati, include your barangay, building and preferred time in your inquiry. We confirm the exact location and therapist availability before accepting a booking.",
    treatmentHeading: "Choose a massage that suits you",
    treatmentDetails:
      "Ask about Swedish, Shiatsu, full body massage and other listed treatments for your home, condo or hotel appointment. Treatment and therapist availability can vary by schedule and location.",
  },
  {
    slug: "hotel-massage-pasay",
    city: "Pasay City",
    eyebrow: "HOTEL & HOME MASSAGE · PASAY",
    title: "Hotel room massage service in Pasay City.",
    intro:
      "Request a professional massage at a Pasay hotel, home or condominium. We confirm your exact address, preferred treatment and schedule before dispatch.",
    titleTag: "Hotel Massage Service in Pasay City | Spa Central Massage",
    description:
      "Arrange hotel room massage or home service massage in Pasay City, including requests near MOA and airport hotels. Rates start at ₱450 per hour; confirm availability.",
    locationHeading: "Hotel and home appointments in Pasay",
    locationDetails:
      "For a hotel room massage near MOA or the airport, send the hotel name, address and preferred appointment time. We will check whether the location and schedule can be accommodated; please confirm with your hotel that outside therapists may visit.",
    treatmentHeading: "Share your preferred treatment",
    treatmentDetails:
      "Choose from listed massage styles such as full body, Swedish, Shiatsu and Foot Reflexology. Tell us your preference when you inquire so we can confirm the treatment and therapist availability for Pasay.",
  },
  {
    slug: "home-service-massage-mandaluyong",
    city: "Mandaluyong City",
    eyebrow: "HOME, CONDO & HOTEL MASSAGE · MANDALUYONG",
    title: "Home service massage in Mandaluyong City.",
    intro:
      "Arrange an outcall massage at your Mandaluyong home, condominium or hotel. Send your building or neighborhood and preferred schedule for an availability check.",
    titleTag: "Home Service Massage in Mandaluyong City | Spa Central Massage",
    description:
      "Request condo, home or hotel massage service in Mandaluyong City. Choose Thai, full body and other listed treatments from ₱450 per hour; confirm location availability.",
    locationHeading: "Condo and home massage in Mandaluyong",
    locationDetails:
      "For a residential complex or condo, include the building name, street or barangay and any access instructions in your request. We confirm the address, appointment details and current therapist availability before booking.",
    treatmentHeading: "Ask about Thai and full body massage",
    treatmentDetails:
      "Thai Massage and Full Body Massage are among our listed services. You can also ask about other massage styles; treatment availability is confirmed for your chosen date and location.",
  },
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
