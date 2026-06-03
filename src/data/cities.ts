export interface City {
  id: string;
  name: string;
  subtitle: string;
  image: string;
  badge: string;
}

export const cities: City[] = [
  {
    id: "mumbai",
    name: "Mumbai",
    subtitle: "The city where the experience began.",
    image: "/asset/cities/mumbai.jpg",
    badge: "ORIGINAL CITY",
  },
  {
    id: "ncr",
    name: "NCR",
    subtitle: "A new frontier.",
    image: "/asset/cities/delhi.jpg",
    badge: "NEW FRONTIER",
  },
];
