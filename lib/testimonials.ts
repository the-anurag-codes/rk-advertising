export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
  avatar?: string;
}

export const testimonials: Testimonial[] = [
  {
    id: "1",
    name: "Rajiv Sharma",
    role: "Owner",
    company: "Sharma Electronics, Sector 18 Noida",
    content:
      "We've been getting our flex banners and glow boards done at RK Advertising for 8 years now. Ramraksha ji always delivers on time, and the print quality is consistently excellent. When we moved to a bigger shop, they redid all our signage in 3 days. Highly reliable.",
    rating: 5,
    avatar: "RS",
  },
  {
    id: "2",
    name: "Priya Mehta",
    role: "Manager",
    company: "Spice Route Restaurant, Noida",
    content:
      "Ordered laminated menu cards and a roll-up standee for our new restaurant. The colours came out exactly like our design, the lamination is sturdy — even after being handled 100 times a day. Same-day flex banner delivery saved us during our launch event. Absolutely recommend.",
    rating: 5,
    avatar: "PM",
  },
  {
    id: "3",
    name: "Anil Gupta",
    role: "Director",
    company: "Gupta Realty, Greater Noida",
    content:
      "We needed 500 brochures and 200 carry bags for a property expo in 48 hours. RK Advertising pulled it off without compromising quality. Colours were vibrant, folds were crisp, and the bags had a premium feel. Their bulk pricing is very competitive too.",
    rating: 5,
    avatar: "AG",
  },
  {
    id: "4",
    name: "Sunita Yadav",
    role: "Principal",
    company: "Sunrise Academy, Sector-62 Noida",
    content:
      "We order our annual school calendars and bill books from RK Advertising every year. The calendar design team understood exactly what we needed, and delivery was before our deadline. The visiting cards for our new teachers look very professional — parents are always impressed.",
    rating: 5,
    avatar: "SY",
  },
];
