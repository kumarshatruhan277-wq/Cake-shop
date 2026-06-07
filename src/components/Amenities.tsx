import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FiPlay } from "react-icons/fi";
import { GiPalmTree, GiLotus, GiKnifeFork, GiWeightLiftingUp } from "react-icons/gi";
import { FaCar, FaWifi } from "react-icons/fa";
import amen from "@/assets/amenities-resort.jpg";
import VideoModal from "./VideoModal";

gsap.registerPlugin(ScrollTrigger);

const items = [
  { ico: <GiPalmTree />, lbl: "Infinity Pool" },
  { ico: <GiLotus />, lbl: "Spa & Wellness" },
  { ico: <GiKnifeFork />, lbl: "Fine Dining" },
  { ico: <GiWeightLiftingUp />, lbl: "Fitness Center" },
  { ico: <FaCar />, lbl: "Valet Parking" },
  { ico: <FaWifi />, lbl: "Free Wi-Fi" },
];

export default function Amenities() {
  const ref = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".amen-item", {
        scrollTrigger: { trigger: ref.current!, start: "top 75%" },
        y: 30, opacity: 0, duration: 0.6, stagger: 0.08, ease: "power2.out",
      });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section section-dark" id="amenities" ref={ref}>
      <div className="container-x">
        <div className="amen-grid">
          <div>
            <div className="eyebrow">World Class Amenities</div>
            <h2 style={{ fontSize: "clamp(2rem, 3.5vw, 2.8rem)", marginTop: 16, marginBottom: 10 }}>Unmatched Comfort &amp; Luxury</h2>
            <div className="amen-list">
              {items.map((it, i) => (
                <div key={i} className="amen-item">
                  <div className="ico">{it.ico}</div>
                  <div className="lbl">{it.lbl}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="amen-video">
            <img src={amen} alt="Resort" loading="lazy" />
            <button className="play" onClick={() => setOpen(true)} aria-label="Watch"><FiPlay /></button>
          </div>
        </div>
      </div>
      <VideoModal open={open} onClose={() => setOpen(false)} />
    </section>
  );
}