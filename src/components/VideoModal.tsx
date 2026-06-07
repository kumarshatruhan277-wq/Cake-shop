import { useEffect, useRef } from "react";
import gsap from "gsap";
import { FiX } from "react-icons/fi";

export default function VideoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (open && ref.current) {
      gsap.fromTo(ref.current, { opacity: 0 }, { opacity: 1, duration: 0.3 });
      gsap.fromTo(ref.current.querySelector(".vm-frame"), { scale: 0.85, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(1.4)" });
    }
  }, [open]);
  if (!open) return null;
  return (
    <div ref={ref} style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,.92)", zIndex: 300, display: "grid", placeItems: "center", padding: 24 }}>
      <button onClick={onClose} style={{ position: "absolute", top: 24, right: 24, background: "transparent", border: "none", color: "#fff", fontSize: "2rem", cursor: "pointer" }}><FiX /></button>
      <div className="vm-frame" style={{ width: "min(960px, 100%)", aspectRatio: "16/9" }}>
        <iframe
          width="100%" height="100%"
          src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
          title="Hotel tour"
          frameBorder={0}
          allow="autoplay; encrypted-media"
          allowFullScreen
        />
      </div>
    </div>
  );
}