import { Link } from "@tanstack/react-router";
import { FiUser, FiArrowRight } from "react-icons/fi";
import { LuBed, LuRuler } from "react-icons/lu";
import type { Room } from "@/data/rooms";

export default function RoomCard({ room }: { room: Room }) {
  return (
    <article className="room-card">
      <div className="room-img">
        <img src={room.image} alt={room.name} loading="lazy" />
        {room.popular && <span className="badge">Popular</span>}
        <Link to="/rooms/$id" params={{ id: room.id }} className="arrow" aria-label="View"><FiArrowRight /></Link>
      </div>
      <div className="room-info">
        <h3>{room.name}</h3>
        <div className="room-meta">
          <span><FiUser size={14} /> {room.guests} Guests</span>
          <span><LuBed size={14} /> {room.beds}</span>
          <span><LuRuler size={14} /> {room.size}</span>
        </div>
        <div className="room-price">From <strong>₹{room.price.toLocaleString("en-IN")}</strong> <span className="pn">/ night</span></div>
        <Link to="/rooms/$id" params={{ id: room.id }}><button className="btn-outline-gold">View Details</button></Link>
      </div>
    </article>
  );
}