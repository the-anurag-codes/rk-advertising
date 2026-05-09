export type PortfolioCategory = "All" | "Flex" | "Vinyl" | "Signage" | "Stationery" | "Events";

export interface PortfolioItem {
  id: string;
  title: string;
  category: Exclude<PortfolioCategory, "All">;
  image: string;
  client?: string;
}

export const portfolioItems: PortfolioItem[] = [
  { id: "p1",  title: "Retail Shop Flex Banner",      category: "Flex",       image: "/images/portfolio/p1.jpg",  client: "Sharma Electronics" },
  { id: "p2",  title: "LED Glow Sign Board",           category: "Signage",    image: "/images/portfolio/p2.jpg",  client: "Spice Route Restaurant" },
  { id: "p3",  title: "Corporate Brochure",            category: "Stationery", image: "/images/portfolio/p3.jpg",  client: "Gupta Realty" },
  { id: "p4",  title: "Car Vinyl Wrap",                category: "Vinyl",      image: "/images/portfolio/p4.jpg",  client: "Blue Dart Logistics" },
  { id: "p5",  title: "Event Canopy Setup",            category: "Events",     image: "/images/portfolio/p5.jpg",  client: "Noida Property Expo" },
  { id: "p6",  title: "Premium Visiting Cards",        category: "Stationery", image: "/images/portfolio/p6.jpg",  client: "Arora & Associates" },
  { id: "p7",  title: "Mall Entrance Flex",            category: "Flex",       image: "/images/portfolio/p7.jpg",  client: "The Grand Mall, Sector 18" },
  { id: "p8",  title: "Window Vinyl Graphics",         category: "Vinyl",      image: "/images/portfolio/p8.jpg",  client: "Cafe Brownies" },
  { id: "p9",  title: "School Annual Calendar",        category: "Stationery", image: "/images/portfolio/p9.jpg",  client: "Sunrise Academy" },
  { id: "p10", title: "Outdoor Hoarding",              category: "Flex",       image: "/images/portfolio/p10.jpg", client: "Shiv Realty Projects" },
  { id: "p11", title: "Restaurant Menu Cards",         category: "Stationery", image: "/images/portfolio/p11.jpg", client: "Tandoor Palace" },
  { id: "p12", title: "Trade Fair Standees",           category: "Events",     image: "/images/portfolio/p12.jpg", client: "TechEx India 2024" },
  { id: "p13", title: "ACP Name Board",                category: "Signage",    image: "/images/portfolio/p13.jpg", client: "Dr. Verma's Clinic" },
  { id: "p14", title: "Branded Carry Bags",            category: "Stationery", image: "/images/portfolio/p14.jpg", client: "Fab Fashion Boutique" },
  { id: "p15", title: "Event Stage Backdrop Flex",     category: "Events",     image: "/images/portfolio/p15.jpg", client: "Noida Mahotsav" },
  { id: "p16", title: "3D Letter Signage",             category: "Signage",    image: "/images/portfolio/p16.jpg", client: "LoanBuddy Finance" },
  { id: "p17", title: "One-Way Vision Glass Film",     category: "Vinyl",      image: "/images/portfolio/p17.jpg", client: "Reliance Smart, Sector 62" },
  { id: "p18", title: "Real Estate Brochure Set",      category: "Stationery", image: "/images/portfolio/p18.jpg", client: "Omaxe Township" },
];

export const portfolioCategories: PortfolioCategory[] = [
  "All", "Flex", "Vinyl", "Signage", "Stationery", "Events",
];
