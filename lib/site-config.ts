// Single source of truth for all contact/brand info
// Update these values when the client details change

export const siteConfig = {
  name: "RK Advertising",
  tagline: "Printing that gets you noticed — Since 1996",
  description:
    "RK Advertising is Noida's trusted printing & advertising partner since 1996. Flex printing, vinyl, glow sign boards, visiting cards, brochures, and more — with same-day delivery in Noida.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://rkadvertisingnoida.com",
  phone: "+919718665232",
  phoneDisplay: "+91 97186 65232",
  email: "rkadvertising1996@gmail.com",
  whatsapp: "919718665232",
  whatsappMessage: "Hi RK Advertising, I'd like a quote for printing.",
  address: {
    street: "D-325, First Floor, Sector-10",
    city: "Noida",
    state: "Uttar Pradesh",
    pincode: "201301",
    full: "D-325, First Floor, Sector-10, Noida, Uttar Pradesh – 201301",
  },
  geo: {
    lat: 28.5839,
    lng: 77.3265,
  },
  hours: {
    weekdays: "9:00 AM – 8:00 PM",
    saturday: "9:00 AM – 7:00 PM",
    sunday: "10:00 AM – 4:00 PM",
  },
  social: {
    instagram: "https://instagram.com/rkadvertisingnoida",
    facebook: "https://facebook.com/rkadvertisingnoida",
    whatsapp: "https://wa.me/919718665232",
  },
  founded: 1996,
  stats: {
    years: "29+",
    orders: "5000+",
    services: "13",
    turnaround: "24-hr",
  },
};

export type SiteConfig = typeof siteConfig;
