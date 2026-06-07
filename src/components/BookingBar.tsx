import { useState } from "react";
import { FiCalendar, FiUser, FiHome } from "react-icons/fi";
import { useNavigate } from "@tanstack/react-router";

export default function BookingBar() {
  const today = new Date().toISOString().slice(0, 10);
  const tomorrow = new Date(Date.now() + 86400000 * 2).toISOString().slice(0, 10);
  const [checkIn, setCheckIn] = useState(today);
  const [checkOut, setCheckOut] = useState(tomorrow);
  const [guests, setGuests] = useState("2 Adults, 1 Child");
  const [rooms, setRooms] = useState("1 Room");
  const nav = useNavigate();

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (new Date(checkOut) <= new Date(checkIn)) {
      alert("Check-out must be after check-in.");
      return;
    }
    nav({ to: "/rooms", search: { checkIn, checkOut, guests, rooms } as any });
  };

  return (
    <form className="booking-bar container-x" onSubmit={submit}>
      <div className="field">
        <div className="label">Check In</div>
        <div className="value"><FiCalendar color="var(--gold)" /><input type="date" value={checkIn} min={today} onChange={(e) => setCheckIn(e.target.value)} /></div>
      </div>
      <div className="field">
        <div className="label">Check Out</div>
        <div className="value"><FiCalendar color="var(--gold)" /><input type="date" value={checkOut} min={checkIn} onChange={(e) => setCheckOut(e.target.value)} /></div>
      </div>
      <div className="field">
        <div className="label">Guests</div>
        <div className="value"><FiUser color="var(--gold)" />
          <select value={guests} onChange={(e) => setGuests(e.target.value)}>
            <option>1 Adult</option><option>2 Adults</option><option>2 Adults, 1 Child</option><option>2 Adults, 2 Children</option><option>3 Adults</option><option>4 Adults</option>
          </select>
        </div>
      </div>
      <div className="field">
        <div className="label">Rooms</div>
        <div className="value"><FiHome color="var(--gold)" />
          <select value={rooms} onChange={(e) => setRooms(e.target.value)}>
            <option>1 Room</option><option>2 Rooms</option><option>3 Rooms</option><option>4 Rooms</option>
          </select>
        </div>
      </div>
      <button className="check-btn" type="submit">Check Availability</button>
    </form>
  );
}