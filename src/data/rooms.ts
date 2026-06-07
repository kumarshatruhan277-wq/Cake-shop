import deluxe from "@/assets/room-deluxe.jpg";
import executive from "@/assets/room-executive.jpg";
import premium from "@/assets/room-premium.jpg";
import royal from "@/assets/room-royal.jpg";

export type Room = {
  id: string;
  name: string;
  image: string;
  guests: number;
  beds: string;
  size: string;
  price: number;
  popular?: boolean;
  desc: string;
};

export const rooms: Room[] = [
  { id: "deluxe", name: "Deluxe Room", image: deluxe, guests: 2, beds: "1 Bed", size: "28 m²", price: 8999,
    desc: "Elegantly appointed room with king bed, ocean view, and signature amenities." },
  { id: "executive", name: "Executive Room", image: executive, guests: 2, beds: "1 Bed", size: "32 m²", price: 11999,
    desc: "Spacious room with separate seating area and panoramic windows." },
  { id: "premium", name: "Premium Suite", image: premium, guests: 2, beds: "1 Bed", size: "45 m²", price: 16999, popular: true,
    desc: "Lavish suite with sweeping sea views, plush living space and butler service." },
  { id: "royal", name: "Royal Suite", image: royal, guests: 2, beds: "1 Bed", size: "60 m²", price: 24999,
    desc: "Our signature suite — palatial living, private terrace and bespoke concierge." },
];