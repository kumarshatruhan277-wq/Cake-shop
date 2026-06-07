import { useEffect, useRef } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, EffectFade, Pagination, Navigation } from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-fade";
import { FiChevronLeft, FiChevronRight, FiPlay } from "react-icons/fi";
import gsap from "gsap";
import hero from "@/assets/hero-hotel.jpg";
import amen from "@/assets/amenities-resort.jpg";
import offer from "@/assets/offer-dining.jpg";

const slides = [hero, amen, offer];

export default function Hero({ onWatch }: { onWatch: () => void }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.from(".hero-anim", { y: 40, opacity: 0, duration: 1, stagger: 0.15, ease: "power3.out", delay: 0.2 });
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <section className="hero" ref={ref}>
      <Swiper
        modules={[Autoplay, EffectFade, Pagination, Navigation]}
        effect="fade"
        autoplay={{ delay: 5000, disableOnInteraction: false }}
        loop
        navigation={{ prevEl: ".h-prev", nextEl: ".h-next" }}
        pagination={{ el: ".h-dots", clickable: true, bulletClass: "h-bullet", bulletActiveClass: "active", renderBullet: (_, c) => `<span class="${c}"></span>` }}
        style={{ position: "absolute", inset: 0 }}
      >
        {slides.map((src, i) => (
          <SwiperSlide key={i}>
            <div className="hero-slide" style={{ backgroundImage: `url(${src})` }} />
          </SwiperSlide>
        ))}
      </Swiper>

      <div className="container-x hero-inner">
        <div className="eyebrow hero-anim">Welcome to Royal Palace</div>
        <h1 className="hero-anim">Experience Luxury<br />Like Never Before</h1>
        <p className="hero-anim">Indulge in world-class hospitality and unforgettable moments at the finest hotel in town.</p>
        <div className="hero-actions hero-anim">
          <a href="#rooms" className="btn-gold">Explore Rooms</a>
          <button className="watch-btn" onClick={onWatch}>
            <span className="play"><FiPlay /></span> Watch Video
          </button>
        </div>
      </div>

      <div className="hero-arrows">
        <button className="h-prev" aria-label="Prev"><FiChevronLeft /></button>
        <button className="h-next" aria-label="Next"><FiChevronRight /></button>
      </div>
      <div className="hero-dots h-dots" />
    </section>
  );
}