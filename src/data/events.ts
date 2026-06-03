export interface ModalTier {
  name: string;
  price: string;
  perks?: string[];
}

export interface EventModal {
  title: string;
  subtitle: string;
  description: string;
  tiers: ModalTier[];
  button: string;
}

export interface EventItem {
  id: string;
  title: string;
  city: string;
  date: string;
  image: string;
  description: string;
  shortDesc: string;
  accessLevel: string;
  modal: EventModal;
}

export const events: EventItem[] = [
  {
    id: "technovilla",
    title: "Technovilla",
    city: "Mumbai",
    date: "16 August 2026",
    image: "/asset/techno.png",
    description:
      "A high-energy technology and culture experience bringing together innovation, creators, music, networking, and immersive entertainment.",
    shortDesc: "Technology, culture, music and community collide.",
    accessLevel: "VIP",
    modal: {
      title: "TECHNOVILLA",
      subtitle: "Mumbai \u2022 16 August 2026",
      description:
        "A high-energy technology and culture experience bringing together innovation, creators, music, networking, and immersive entertainment.",
      tiers: [
        {
          name: "GENERAL ACCESS",
          price: "\u20B92,499",
          perks: ["Standard Entry", "Event Access", "Complimentary Drink"],
        },
        {
          name: "VIP ACCESS",
          price: "\u20B95,999",
          perks: [
            "Priority Entry",
            "VIP Lounge",
            "Premium Networking Area",
            "2 Complimentary Drinks",
          ],
        },
        {
          name: "ULTRA ACCESS",
          price: "\u20B912,499",
          perks: [
            "Private Table",
            "Premium Hospitality",
            "Artist Meet & Greet",
            "Open Bar",
          ],
        },
      ],
      button: "BOOK TECHNOVILLA",
    },
  },
  {
    id: "ppop",
    title: "P-Pop",
    city: "Mumbai",
    date: "13 September 2026",
    image: "/asset/ppop.png",
    description:
      "An immersive pop-culture celebration featuring performances, artists, community experiences, and exclusive entertainment.",
    shortDesc: "Pop culture reimagined through immersive experiences.",
    accessLevel: "Premium",
    modal: {
      title: "P-POP",
      subtitle: "Mumbai \u2022 13 September 2026",
      description:
        "An immersive pop-culture celebration featuring performances, artists, community experiences, and exclusive entertainment.",
      tiers: [
        {
          name: "GENERAL ACCESS",
          price: "\u20B92,499",
          perks: ["Standard Entry", "Event Access", "Complimentary Drink"],
        },
        {
          name: "VIP ACCESS",
          price: "\u20B95,999",
          perks: [
            "Priority Entry",
            "VIP Lounge",
            "Premium Networking Area",
            "2 Complimentary Drinks",
          ],
        },
        {
          name: "ULTRA ACCESS",
          price: "\u20B912,499",
          perks: [
            "Private Table",
            "Premium Hospitality",
            "Artist Meet & Greet",
            "Open Bar",
          ],
        },
      ],
      button: "BOOK P-POP",
    },
  },
  {
    id: "summer16",
    title: "Summer '16",
    city: "NCR",
    date: "4 October 2026",
    image: "/asset/summer.png",
    description:
      "A seasonal flagship experience featuring music, curated entertainment, immersive production, and unforgettable nightlife.",
    shortDesc: "The return of an unforgettable era.",
    accessLevel: "Exclusive",
    modal: {
      title: "SUMMER '16",
      subtitle: "NCR \u2022 4 October 2026",
      description:
        "A nostalgic summer-inspired experience combining music, lifestyle, culture, and unforgettable nightlife moments.",
      tiers: [
        {
          name: "GENERAL ACCESS",
          price: "\u20B92,499",
          perks: ["Standard Entry", "Event Access", "Complimentary Drink"],
        },
        {
          name: "VIP ACCESS",
          price: "\u20B95,999",
          perks: [
            "Priority Entry",
            "VIP Lounge",
            "Premium Networking Area",
            "2 Complimentary Drinks",
          ],
        },
        {
          name: "ULTRA ACCESS",
          price: "\u20B912,499",
          perks: [
            "Private Table",
            "Premium Hospitality",
            "Artist Meet & Greet",
            "Open Bar",
          ],
        },
      ],
      button: "BOOK SUMMER '16",
    },
  },
];
