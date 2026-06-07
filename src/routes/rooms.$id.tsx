import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import RoomCard from "@/components/RoomCard";
import { rooms } from "@/data/rooms";
import { FiUser, FiStar } from "react-icons/fi";
import { LuBed, LuRuler } from "react-icons/lu";

export const Route = createFileRoute("/rooms/$id")({
  component: RoomDetail,
  notFoundComponent: () => (
    <><Navbar /><div className="page-hero"><h1>Room not found</h1></div><Footer /></>
  ),
  errorComponent: ({ error }) => (
    <><Navbar /><div className="page-hero"><h1>Something went wrong</h1><p>{error.message}</p></div><Footer /></>
  ),
  loader: ({ params }) => {
    const r = rooms.find((x) => x.id === params.id);
    if (!r) throw notFound();
    return r;
  },
});

function RoomDetail() {
  const room = Route.useLoaderData();
  const related = rooms.filter((r) => r.id !== room.id).slice(0, 3);
  const [form, setForm] = useState({ name: "", email: "", checkIn: "", checkOut: "" });
  return (
    <>
      <Navbar />
      <section className="page-hero" style={{ backgroundImage: `linear-gradient(rgba(8,17,32,.7), rgba(8,17,32,.7)), url(${room.image})`, backgroundSize: "cover", backgroundPosition: "center" }}>
        <div className="container-x">
          <div className="crumb">Home / Rooms / {room.name}</div>
          <h1>{room.name}</h1>
        </div>
      </section>
      <section className="section section-light">
        <div className="container-x" style={{ display: "grid", gridTemplateColumns: "1.6fr 1fr", gap: 50 }}>
          <div>
            <img src={room.image} alt={room.name} style={{ width: "100%", marginBottom: 30 }} />
            <h2 style={{ fontSize: "2rem", marginBottom: 16 }}>About this room</h2>
            <p style={{ color: "#555", lineHeight: 1.8, marginBottom: 24 }}>{room.desc} Crafted with the finest materials and thoughtful detail, every moment here feels effortlessly indulgent.</p>
            <div className="room-meta" style={{ fontSize: ".9rem" }}>
              <span><FiUser /> {room.guests} Guests</span>
              <span><LuBed /> {room.beds}</span>
              <span><LuRuler /> {room.size}</span>
            </div>
            <h3 style={{ margin: "30px 0 14px", fontSize: "1.3rem" }}>Amenities</h3>
            <ul style={{ display: "grid", gridTemplateColumns: "repeat(2, 1fr)", gap: 10, color: "#555", fontSize: ".9rem", listStyle: "none", padding: 0 }}>
              {["Free Wi-Fi", "Mini Bar", "Sea View", "Air Conditioning", "Smart TV", "Room Service", "Spa Access", "Breakfast"].map((a) => (
                <li key={a}>• {a}</li>
              ))}
            </ul>
            <h3 style={{ margin: "30px 0 14px", fontSize: "1.3rem" }}>Guest Reviews</h3>
            {[1,2].map((i) => (
              <div key={i} style={{ borderTop: "1px solid #eee", padding: "16px 0" }}>
                <div style={{ display: "flex", gap: 4, color: "var(--gold)", marginBottom: 6 }}>{[...Array(5)].map((_,k)=><FiStar key={k} fill="currentColor" />)}</div>
                <div style={{ fontWeight: 600 }}>Aanya S.</div>
                <div style={{ color: "#666", fontSize: ".9rem" }}>An unforgettable stay. Service was impeccable and the room views are breathtaking.</div>
              </div>
            ))}
          </div>
          <aside style={{ background: "#fafafa", padding: 30, position: "sticky", top: 100, height: "fit-content" }}>
            <div style={{ fontFamily: "var(--font-display)", fontSize: "1.6rem", color: "var(--gold)", marginBottom: 4 }}>₹{room.price.toLocaleString("en-IN")}<span style={{ fontSize: ".8rem", color: "#888" }}> / night</span></div>
            <form className="form" style={{ marginTop: 18 }} onSubmit={(e) => { e.preventDefault(); alert("Booking request sent!"); }}>
              <input required placeholder="Full Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <div className="row2">
                <input required type="date" value={form.checkIn} onChange={(e) => setForm({ ...form, checkIn: e.target.value })} />
                <input required type="date" value={form.checkOut} onChange={(e) => setForm({ ...form, checkOut: e.target.value })} />
              </div>
              <button className="btn-gold" type="submit" style={{ width: "100%" }}>Reserve Now</button>
            </form>
          </aside>
        </div>
      </section>
      <section className="section section-light" style={{ paddingTop: 0 }}>
        <div className="container-x">
          <div className="s-head"><h2>You May Also Like</h2></div>
          <div className="rooms-grid" style={{ gridTemplateColumns: "repeat(3, 1fr)" }}>
            {related.map((r) => <RoomCard key={r.id} room={r} />)}
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}