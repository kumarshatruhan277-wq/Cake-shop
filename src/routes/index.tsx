import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import BookingBar from "@/components/BookingBar";
import RoomsSection from "@/components/RoomsSection";
import Amenities from "@/components/Amenities";
import Offer from "@/components/Offer";
import VideoModal from "@/components/VideoModal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Royal Palace — Luxury Hotel & Resort" },
      { name: "description", content: "Experience luxury like never before. World-class rooms, dining, spa and amenities at the finest hotel in town." },
      { property: "og:title", content: "Royal Palace — Luxury Hotel & Resort" },
      { property: "og:description", content: "World-class hospitality and unforgettable moments." },
    ],
  }),
  component: Index,
});

function Index() {
  const [video, setVideo] = useState(false);
  return (
    <>
      <Navbar />
      <Hero onWatch={() => setVideo(true)} />
      <BookingBar />
      <RoomsSection />
      <Amenities />
      <Offer />
      <Footer />
      <VideoModal open={video} onClose={() => setVideo(false)} />
    </>
  );
}
