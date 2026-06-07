import { FiGift, FiCoffee } from "react-icons/fi";
import { GiLotus } from "react-icons/gi";
import { Link } from "@tanstack/react-router";
import offer from "@/assets/offer-dining.jpg";

export default function Offer() {
  return (
    <section className="offer" id="offers" style={{ backgroundImage: `url(${offer})` }}>
      <div className="container-x offer-inner">
        <div>
          <div className="eyebrow">Special Offer</div>
          <h2>Summer Getaway Offer</h2>
          <p>Enjoy up to 30% off on your stay with complimentary breakfast and spa access.</p>
          <Link to="/rooms"><button className="btn-gold">Book Now</button></Link>
        </div>
        <div className="offer-card">
          <div className="row">
            <div className="ico"><FiGift /></div>
            <div><div className="title">30% Off</div><div className="sub">On Room Bookings</div></div>
          </div>
          <div className="row">
            <div className="ico"><FiCoffee /></div>
            <div><div className="title">Free Breakfast</div><div className="sub">For Two People</div></div>
          </div>
          <div className="row">
            <div className="ico"><GiLotus /></div>
            <div><div className="title">Spa Access</div><div className="sub">Complimentary</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}