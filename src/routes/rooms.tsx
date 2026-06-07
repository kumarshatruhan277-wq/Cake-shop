import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/data/rooms";
import { GiCrown } from "react-icons/gi";

export const Route = createFileRoute("/rooms")({
  head: () => ({
    meta: [
      { title: "Rooms & Suites — Royal Palace" },
      { name: "description", content: "Explore our collection of luxurious rooms and suites." },
    ],
  }),
  component: RoomsPage,
});

function RoomsPage() {
  return (
    <>
      <Navbar />
      <section className="page-hero">
        <div className="container-x">
          <div className="crumb">Home / Rooms</div>
          <h1>Rooms &amp; Suites</h1>
          <GiCrown style={{ color: "var(--gold)", marginTop: 8 }} />
        </div>
      </section>
      <section className="section section-light">
        <div className="container-x">
          <div className="rooms-grid">
            {rooms.map((r) => <RoomCard key={r.id} room={r} />)}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}