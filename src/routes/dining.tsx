import { createFileRoute } from "@tanstack/react-router";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { useState } from "react";

export const Route = createFileRoute("/dining")({
  head: () => ({ meta: [{ title: "Dining — Royal Palace" }, { name: "description", content: "Discover our culinary destinations." }] }),
  component: Dining,
});

const venues = [
  { name: "Fine Dining", img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200", desc: "Modern European cuisine in our signature restaurant." },
  { name: "Rooftop Dining", img: "https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1200", desc: "Skyline views paired with a curated tasting menu." },
  { name: "Beach Dining", img: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&sat=-100", desc: "Toes in the sand, fresh seafood by candlelight." },
  { name: "Bar Lounge", img: "https://images.unsplash.com/photo-1470337458703-46ad1756a187?w=1200", desc: "Craft cocktails and live music until late." },
];

function Dining() {
  const [r, setR] = useState({ name: "", email: "", date: "", time: "", guests: "2", venue: "Fine Dining" });
  return (
    <>
      <Navbar />
      <section className="page-hero"><div className="container-x"><div className="crumb">Home / Dining</div><h1>Culinary Experiences</h1></div></section>
      <section className="section section-light">
        <div className="container-x">
          <div className="dining-grid">
            {venues.map((v) => (
              <div key={v.name} className="dining-card">
                <img src={v.img} alt={v.name} loading="lazy" />
                <div className="ov"><h3>{v.name}</h3><p>{v.desc}</p></div>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="section section-dark">
        <div className="container-x" style={{ maxWidth: 640 }}>
          <div className="s-head"><div className="eyebrow" style={{ justifyContent: "center" }}>Reservation</div><h2 style={{ color: "#fff" }}>Reserve Your Table</h2></div>
          <form className="form" onSubmit={(e) => { e.preventDefault(); alert("Reservation requested!"); }}>
            <div className="row2">
              <input required placeholder="Name" value={r.name} onChange={(e) => setR({ ...r, name: e.target.value })} />
              <input required type="email" placeholder="Email" value={r.email} onChange={(e) => setR({ ...r, email: e.target.value })} />
            </div>
            <div className="row2">
              <input required type="date" value={r.date} onChange={(e) => setR({ ...r, date: e.target.value })} />
              <input required type="time" value={r.time} onChange={(e) => setR({ ...r, time: e.target.value })} />
            </div>
            <div className="row2">
              <select value={r.guests} onChange={(e) => setR({ ...r, guests: e.target.value })}>{[1,2,3,4,5,6,7,8].map(n => <option key={n}>{n}</option>)}</select>
              <select value={r.venue} onChange={(e) => setR({ ...r, venue: e.target.value })}>{venues.map(v => <option key={v.name}>{v.name}</option>)}</select>
            </div>
            <button className="btn-gold" type="submit">Reserve Table</button>
          </form>
        </div>
      </section>
      <Footer />
    </>
  );
}