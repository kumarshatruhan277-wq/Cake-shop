import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FiX } from "react-icons/fi";
import deluxe from "@/assets/room-deluxe.jpg";
import executive from "@/assets/room-executive.jpg";
import premium from "@/assets/room-premium.jpg";
import royal from "@/assets/room-royal.jpg";
import hero from "@/assets/hero-hotel.jpg";
import amen from "@/assets/amenities-resort.jpg";
import offer from "@/assets/offer-dining.jpg";

gsap.registerPlugin(ScrollTrigger);

export const Route = createFileRoute("/gallery")({
  head: () => ({ meta: [{ title: "Gallery — Royal Palace" }] }),
  component: Gallery,
});

const items = [
  { src: hero, cat: "Exterior" },
  { src: deluxe, cat: "Rooms" },
  { src: amen, cat: "Amenities" },
  { src: executive, cat: "Rooms" },
  { src: offer, cat: "Dining" },
  { src: premium, cat: "Rooms" },
  { src: royal, cat: "Rooms" },
  { src: amen, cat: "Exterior" },
  { src: offer, cat: "Dining" },
];
const cats = ["All", "Rooms", "Dining", "Amenities", "Exterior"];

function Gallery() {
  const [filter, setFilter] = useState("All");
  const [lb, setLb] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from("figure", { opacity: 0, y: 30, duration: 0.5, stagger: 0.05, scrollTrigger: { trigger: ref.current!, start: "top 80%" } });
    }, ref);
    return () => ctx.revert();
  }, [filter]);
  const shown = items.filter((i) => filter === "All" || i.cat === filter);
  return (
    <>
      <Navbar />
      <section className="page-hero"><div className="container-x"><div className="crumb">Home / Gallery</div><h1>Gallery</h1></div></section>
      <section className="section section-light">
        <div className="container-x" ref={ref}>
          <div className="gal-tabs">
            {cats.map((c) => (
              <button key={c} className={filter === c ? "active" : ""} onClick={() => setFilter(c)}>{c}</button>
            ))}
          </div>
          <div className="gallery-grid">
            {shown.map((it, i) => (
              <figure key={i} onClick={() => setLb(it.src)}>
                <img src={it.src} alt={it.cat} loading="lazy" />
              </figure>
            ))}
          </div>
        </div>
      </section>
      {lb && (
        <div className="lb" onClick={() => setLb(null)}>
          <button className="x"><FiX /></button>
          <img src={lb} alt="" />
        </div>
      )}
      <Footer />
    </>
  );
}