import { GiCrown } from "react-icons/gi";
import RoomCard from "./RoomCard";
import { rooms } from "@/data/rooms";

export default function RoomsSection() {
  return (
    <section className="section section-light" id="rooms">
      <div className="container-x">
        <div className="s-head">
          <div className="eyebrow">Rooms &amp; Suites</div>
          <h2>Luxurious Rooms &amp; Suites</h2>
          <GiCrown className="crown" />
          <p>Discover a collection of elegantly designed rooms and suites crafted for your comfort and relaxation.</p>
        </div>
        <div className="rooms-grid">
          {rooms.map((r) => <RoomCard key={r.id} room={r} />)}
        </div>
      </div>
    </section>
  );
}