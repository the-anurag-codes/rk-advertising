export interface Service {
  id: string;
  name: string;
  slug: string;
  icon: string;
  shortDescription: string;
  fullDescription: string;
  materials?: string[];
  turnaround: string;
  minOrder: string;
  images: string[];
  popular?: boolean;
}

export const services: Service[] = [
  {
    id: "flex-printing",
    name: "Flex Printing",
    slug: "flex-printing",
    icon: "Layers",
    shortDescription: "High-resolution flex banners for shops, events & outdoor hoardings.",
    fullDescription:
      "Our flex printing service delivers vivid, weather-resistant banners built for Indian outdoor conditions. Using UV-resistant inks on premium 280 gsm and 340 gsm flex material, your prints stay sharp under Delhi NCR's harsh summer sun and monsoon rains. We handle any size — from a 2×3 ft shop display to a 40×20 ft highway hoarding. Grommets, hemming, and pole pockets included on request. Widely used by retail shops, real-estate projects, election campaigns, and event organizers. Same-day printing available for orders placed before noon.",
    materials: ["280 gsm flex", "340 gsm flex", "Star flex (premium)"],
    turnaround: "Same day (orders before 12 PM)",
    minOrder: "1 piece",
    images: ["/images/services/flex-1.jpg", "/images/services/flex-2.jpg"],
    popular: true,
  },
  {
    id: "vinyl-printing",
    name: "Vinyl Printing",
    slug: "vinyl-printing",
    icon: "StickyNote",
    shortDescription: "Durable vinyl stickers & wraps for walls, vehicles, and glass.",
    fullDescription:
      "Vinyl printing is the go-to choice when you need crisp graphics on any surface. We print on cast vinyl, calendared vinyl, and one-way vision film — perfect for car wraps, window graphics, wall murals, and floor decals. Our cut-vinyl service is ideal for name boards and signage lettering. All vinyl is laminated for scratch resistance and rated for 3–5 years outdoors. Application service available in Noida and Delhi NCR.",
    materials: ["Cast vinyl", "Calendared vinyl", "One-way vision film"],
    turnaround: "1–2 working days",
    minOrder: "1 piece",
    images: ["/images/services/vinyl-1.jpg", "/images/services/vinyl-2.jpg"],
    popular: true,
  },
  {
    id: "glow-sign-board",
    name: "Glow Sign Board",
    slug: "glow-sign-board",
    icon: "Lightbulb",
    shortDescription: "LED and acrylic glow boards that make your shop unmissable after dark.",
    fullDescription:
      "A well-designed glow sign board is the best 24/7 salesperson for any retail outlet. We fabricate LED glow sign boards with acrylic faces, aluminum composite panel (ACP) backings, and programmable LED modules in warm white, cool white, or RGB. Available in single-face and double-face formats. Our boards are IP65-rated for rain protection and come with a 1-year on-site warranty. Custom shapes, 3D lettering, and logo cutouts are our speciality. Installation included within Noida.",
    materials: ["Acrylic face", "ACP backing", "LED module (warm/cool/RGB)"],
    turnaround: "3–5 working days",
    minOrder: "1 board",
    images: ["/images/services/glow-1.jpg", "/images/services/glow-2.jpg"],
    popular: true,
  },
  {
    id: "standee",
    name: "Standee",
    slug: "standee",
    icon: "RectangleVertical",
    shortDescription: "Roll-up and X-frame standees for exhibitions, offices & retail.",
    fullDescription:
      "Standees are the quickest way to make an impression at trade fairs, exhibitions, showrooms, and bank lobbies. We offer roll-up standees (85×200 cm standard, or custom sizes), X-frame standees for budget use, and L-stand options. Print is on premium 220 gsm scrim-back material with glossy or matte finish. Aluminum housing with bag included. Graphics design support available. Ideal for product launches, brand promotions, hospital reception areas, and real-estate project offices.",
    materials: ["220 gsm scrim-back", "Aluminum roll-up housing"],
    turnaround: "1–2 working days",
    minOrder: "1 piece",
    images: ["/images/services/standee-1.jpg", "/images/services/standee-2.jpg"],
  },
  {
    id: "canopy",
    name: "Canopy",
    slug: "canopy",
    icon: "Tent",
    shortDescription: "Branded promotional canopies & outdoor event tents with custom printing.",
    fullDescription:
      "Make your outdoor event, mela stall, or product launch unmissable with a fully branded canopy. We supply pop-up canopy tents (10×10 ft standard) with full-dye-sublimation printing on 600D polyester. Choose from straight-leg or slant-leg frames in powder-coated steel or aluminium. Sidewalls, back walls, and table covers available as add-ons. Canopies are waterproof, UV-resistant, and set up in under 5 minutes.",
    materials: ["600D polyester", "Powder-coated steel/aluminium frame"],
    turnaround: "5–7 working days",
    minOrder: "1 unit",
    images: ["/images/services/canopy-1.jpg", "/images/services/canopy-2.jpg"],
  },
  {
    id: "bill-book",
    name: "Bill Book",
    slug: "bill-book",
    icon: "BookOpen",
    shortDescription: "Custom bill books with GST format, serial numbering & carbon copies.",
    fullDescription:
      "Every shop and service business needs a professional bill book. We print custom bill books in single, double, or triple sets with carbon paper for instant copies. Choose from A4, A5, or custom sizes. Your GST number, logo, address, and banking details are pre-printed on every sheet with serial numbering starting from any number you choose. Available in 50, 100, or 200 sets per book. Padding and cover binding included.",
    materials: ["60 gsm offset paper", "Carbon paper", "Padded cover"],
    turnaround: "2 working days",
    minOrder: "5 books",
    images: ["/images/services/billbook-1.jpg", "/images/services/billbook-2.jpg"],
  },
  {
    id: "visiting-card",
    name: "Visiting Card",
    slug: "visiting-card",
    icon: "CreditCard",
    shortDescription: "Premium business cards — matte, glossy, soft-touch, UV & spot UV finishes.",
    fullDescription:
      "Your visiting card is the first handshake. We print business cards on 300 gsm–450 gsm art card with a range of finishes: glossy lamination, matte lamination, soft-touch velvet, spot-UV highlighting, gold/silver foil stamping, and embossing. Standard 3.5×2 inch and Indian 3.5×2.5 inch sizes. Double-sided printing included at no extra charge. We also do die-cut shapes — round-corner, oval, custom. Minimum order is 100 cards.",
    materials: ["300–450 gsm art card", "Lamination/foil/UV options"],
    turnaround: "1–2 working days",
    minOrder: "100 cards",
    images: ["/images/services/card-1.jpg", "/images/services/card-2.jpg"],
    popular: true,
  },
  {
    id: "pumplate",
    name: "Pumplate",
    slug: "pumplate",
    icon: "Hash",
    shortDescription: "Reflective number plates for vehicles — compliant with Indian road regulations.",
    fullDescription:
      "RK Advertising is one of Noida's established suppliers of high-security reflective number plates for motorcycles, cars, and commercial vehicles. Our plates use 7-layer high-intensity retroreflective sheeting on aluminium blanks, with embossed characters conforming to the IS 10025 standard. We also produce non-standard decorative name plates for private use and colony directories.",
    materials: ["Aluminium blank", "Retroreflective sheeting", "Embossed type"],
    turnaround: "Same day",
    minOrder: "1 set",
    images: ["/images/services/pumplate-1.jpg", "/images/services/pumplate-2.jpg"],
  },
  {
    id: "calendar",
    name: "Calendar",
    slug: "calendar",
    icon: "CalendarDays",
    shortDescription: "Wall, table & pocket calendars with your brand — perfect corporate gifting.",
    fullDescription:
      "Calendars are the most-viewed branded item in any office or home — 365 days of free advertising. We print wall calendars (13 sheets + cover), table calendars with stands, and pocket/diary calendars in short to large runs. Paper options range from 90 gsm art paper to 170 gsm premium gloss. Personalized photo calendars, festival-marked versions in English and Hindi available. Minimum 50 units.",
    materials: ["90–170 gsm art paper", "Coil/staple binding"],
    turnaround: "5–7 working days",
    minOrder: "50 units",
    images: ["/images/services/calendar-1.jpg", "/images/services/calendar-2.jpg"],
  },
  {
    id: "carry-bag",
    name: "Carry Bag",
    slug: "carry-bag",
    icon: "ShoppingBag",
    shortDescription: "Branded paper & non-woven carry bags for retail, gifts & events.",
    fullDescription:
      "Ditch the plain poly bag — branded carry bags are a walking advertisement. We print on kraft paper bags, glossy art paper bags, and non-woven PP fabric bags in all standard sizes from small gift bags to large shopping bags. Rope handles, ribbon handles, or flat handles in your brand color. Full-color printing with glossy or matte lamination. Minimum order 100 units.",
    materials: ["Kraft paper", "Art paper", "Non-woven PP fabric"],
    turnaround: "3–5 working days",
    minOrder: "100 pieces",
    images: ["/images/services/carrybag-1.jpg", "/images/services/carrybag-2.jpg"],
  },
  {
    id: "brochure",
    name: "Brochure",
    slug: "brochure",
    icon: "FileText",
    shortDescription: "Tri-fold, bi-fold & Z-fold brochures on premium paper for every industry.",
    fullDescription:
      "A well-designed brochure is the ultimate sales leave-behind. We print brochures in A4 (tri-fold), DL (slim), and A5 (bi-fold) sizes on 130 gsm to 250 gsm art paper with glossy or matte lamination. Z-fold, accordion, and gate-fold formats available on request. Full-bleed colour printing on both sides. Ideal for real-estate projects, hospitals, schools, hotels, and product catalogs.",
    materials: ["130–250 gsm art paper", "Glossy/matte lamination"],
    turnaround: "2–3 working days",
    minOrder: "100 copies",
    images: ["/images/services/brochure-1.jpg", "/images/services/brochure-2.jpg"],
    popular: true,
  },
  {
    id: "menu-card",
    name: "Menu Card",
    slug: "menu-card",
    icon: "UtensilsCrossed",
    shortDescription: "Restaurant menus in laminated, folder & board formats — durable & elegant.",
    fullDescription:
      "Your menu card is a silent waiter — it sells before the food arrives. We design and print menus for restaurants, cafes, cloud kitchens, bars, and hotels. Options include single-sheet laminated menus (water and stain-resistant), spiral-bound booklets, wooden-cover folders with inserted sheets, and digital QR code menus as a companion. A4 and A5 most common; custom sizes available.",
    materials: ["300 gsm card", "Matte/gloss lamination", "Folder options"],
    turnaround: "2–3 working days",
    minOrder: "10 copies",
    images: ["/images/services/menu-1.jpg", "/images/services/menu-2.jpg"],
  },
  {
    id: "envelopes",
    name: "Envelopes",
    slug: "envelopes",
    icon: "Mail",
    shortDescription: "Branded DL and A4 envelopes for corporate correspondence & mailers.",
    fullDescription:
      "Branded envelopes complete your professional identity. We print custom envelopes in DL (110×220 mm), C5 (162×229 mm), and C4/A4 sizes on white wove or kraft paper. Full-color printing of your logo, address, tagline, and decorative elements on both sides. Window envelopes for invoices and statements also available. MOQ 250 units. GST invoice provided.",
    materials: ["90 gsm white wove", "80 gsm kraft paper"],
    turnaround: "2–3 working days",
    minOrder: "250 pieces",
    images: ["/images/services/envelope-1.jpg", "/images/services/envelope-2.jpg"],
  },
];

export const serviceNames = services.map((s) => s.name);
