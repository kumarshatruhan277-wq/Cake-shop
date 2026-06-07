import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";

export const Route = createFileRoute("/contact")({
  head: () => ({ meta: [{ title: "Contact — Royal Palace" }] }),
  component: Contact,
});

function Contact() {
  const [f, setF] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);
  return (
    <>
      <Navbar />
      <section className="page-hero"><div className="container-x"><div className="crumb">Home / Contact</div><h1>Get in Touch</h1></div></section>
      <section className="section section-light">
        <div className="container-x">
          <div className="contact-grid">
            <div className="contact-info">
              <div className="eyebrow">Reach Us</div>
              <h2 style={{ fontSize: "2rem", margin: "14px 0 24px" }}>We'd love to hear from you</h2>
              <div className="item"><div className="ico"><FiMapPin /></div><div><h4>Address</h4><p>123 Palace Avenue, Marine Drive<br />Mumbai 400001, India</p></div></div>
              <div className="item"><div className="ico"><FiPhone /></div><div><h4>Phone</h4><p>+91 22 5555 0100</p></div></div>
              <div className="item"><div className="ico"><FiMail /></div><div><h4>Email</h4><p>stay@royalpalace.com</p></div></div>
              <div style={{ marginTop: 30 }}>
                <iframe
                  title="Map"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d241317.11609823796!2d72.71637098750001!3d19.082197999999998!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1sMumbai!5e0!3m2!1sen!2sin!4v1700000000000"
                  width="100%" height="240" style={{ border: 0 }} loading="lazy"
                />
              </div>
            </div>
            <div>
              <form className="form" onSubmit={(e) => { e.preventDefault(); setSent(true); setF({ name: "", email: "", subject: "", message: "" }); }}>
                <div className="row2">
                  <input required placeholder="Your Name" value={f.name} onChange={(e) => setF({ ...f, name: e.target.value })} />
                  <input required type="email" placeholder="Email" value={f.email} onChange={(e) => setF({ ...f, email: e.target.value })} />
                </div>
                <input required placeholder="Subject" value={f.subject} onChange={(e) => setF({ ...f, subject: e.target.value })} />
                <textarea required rows={6} placeholder="Your Message" value={f.message} onChange={(e) => setF({ ...f, message: e.target.value })} />
                <button className="btn-gold" type="submit">Send Message</button>
                {sent && <div style={{ color: "var(--gold)", fontSize: ".9rem" }}>Thank you — we'll be in touch shortly.</div>}
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}