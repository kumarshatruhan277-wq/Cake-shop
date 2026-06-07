import { Link } from "@tanstack/react-router";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");
  return (
    <footer className="foot">
      <div className="container-x">
        <div className="foot-grid">
          <div>
            <h4 style={{ color: "var(--gold)", letterSpacing: ".18em", fontSize: "1.1rem" }}>ROYAL PALACE</h4>
            <p style={{ fontSize: ".88rem", lineHeight: 1.7, marginBottom: 16 }}>
              A timeless destination of refined luxury, where world-class hospitality meets unforgettable moments by the sea.
            </p>
            <div className="socials">
              <a href="#" aria-label="Facebook"><FaFacebookF size={14} /></a>
              <a href="#" aria-label="Instagram"><FaInstagram size={14} /></a>
              <a href="#" aria-label="Twitter"><FaTwitter size={14} /></a>
              <a href="#" aria-label="YouTube"><FaYoutube size={14} /></a>
            </div>
          </div>
          <div>
            <h4>Quick Links</h4>
            <Link to="/">Home</Link>
            <Link to="/rooms">Rooms &amp; Suites</Link>
            <Link to="/dining">Dining</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div>
            <h4>Contact</h4>
            <p style={{ fontSize: ".85rem", lineHeight: 1.9 }}>
              123 Palace Avenue<br />Marine Drive, Mumbai 400001<br /><br />
              +91 22 5555 0100<br />stay@royalpalace.com
            </p>
          </div>
          <div>
            <h4>Newsletter</h4>
            <p style={{ fontSize: ".85rem", marginBottom: 14 }}>Subscribe for exclusive offers and updates.</p>
            <form className="news" onSubmit={(e) => { e.preventDefault(); setEmail(""); alert("Subscribed!"); }}>
              <input type="email" required placeholder="Your email" value={email} onChange={(e) => setEmail(e.target.value)} />
              <button type="submit" className="btn-gold" style={{ width: "100%", padding: "12px" }}>Subscribe</button>
            </form>
          </div>
        </div>
        <div className="foot-bottom">© {new Date().getFullYear()} Royal Palace Hotel &amp; Resort. All rights reserved.</div>
      </div>
    </footer>
  );
}