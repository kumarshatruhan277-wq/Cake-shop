import { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { FiMenu, FiX } from "react-icons/fi";

const links = [
  { to: "/", label: "Home" },
  { to: "/rooms", label: "Rooms" },
  { to: "/rooms", label: "Suites" },
  { to: "/dining", label: "Dining" },
  { to: "/#amenities", label: "Amenities" },
  { to: "/gallery", label: "Gallery" },
  { to: "/#offers", label: "Offers" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <nav className={`lux-nav ${scrolled ? "scrolled" : ""}`}>
      <div className="container-x lux-nav-inner">
        <Link to="/" className="lux-logo">
          <div className="crest">R</div>
          <div>
            <div className="name">ROYAL PALACE</div>
            <div className="sub">HOTEL &amp; RESORT</div>
          </div>
        </Link>
        <div className="lux-links">
          {links.map((l, i) => {
            const isActive = l.to === pathname || (l.to === "/" && pathname === "/" && l.label === "Home");
            return (
              <Link key={i} to={l.to as any} className={isActive ? "active" : ""}>
                {l.label}
              </Link>
            );
          })}
        </div>
        <Link to="/rooms" className="btn-gold" style={{ padding: "12px 22px" }}>Book Now</Link>
        <button className="lux-burger" onClick={() => setOpen(true)} aria-label="Menu"><FiMenu /></button>
      </div>
      <div className={`mob-menu ${open ? "open" : ""}`}>
        <button className="mob-close" onClick={() => setOpen(false)}><FiX /></button>
        {links.map((l, i) => (
          <Link key={i} to={l.to as any} onClick={() => setOpen(false)}>{l.label}</Link>
        ))}
      </div>
    </nav>
  );
}