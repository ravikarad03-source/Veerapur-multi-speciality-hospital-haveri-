"use client";

import { FormEvent, useEffect, useState } from "react";

type Booking = {
  id: string;
  patient: string;
  phone: string;
  service: string;
  visit: "hospital" | "online";
  date: string;
  time: string;
  amount: number;
  status: string;
  createdAt: string;
};

export default function AdminPage() {
  const [authorized, setAuthorized] = useState(false);
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [bookings, setBookings] = useState<Booking[]>([]);

  useEffect(() => {
    setBookings(JSON.parse(localStorage.getItem("veerapur-bookings") || "[]"));
  }, [authorized]);

  function login(event: FormEvent) {
    event.preventDefault();
    if (pin === "95040") {
      setAuthorized(true);
      setError("");
    } else {
      setError("Incorrect PIN");
    }
  }

  function updateStatus(id: string, status: string) {
    const updated = bookings.map((booking) => booking.id === id ? { ...booking, status } : booking);
    setBookings(updated);
    localStorage.setItem("veerapur-bookings", JSON.stringify(updated));
  }

  if (!authorized) {
    return (
      <main className="adminLogin">
        <form onSubmit={login}>
          <span className="brandMark">RK</span>
          <h1>Admin access</h1>
          <p>Enter the clinic admin PIN.</p>
          <input type="password" inputMode="numeric" value={pin} onChange={(event) => setPin(event.target.value)} placeholder="Admin PIN" />
          {error && <small className="loginError">{error}</small>}
          <button className="primary" type="submit">Sign in</button>
        </form>
      </main>
    );
  }

  return (
    <main className="adminPage">
      <header>
        <div className="brand"><span className="brandMark">RK</span><span><strong>Dr. Ravi Karad</strong><small>Admin dashboard · Haveri</small></span></div>
        <button onClick={() => setAuthorized(false)}>Sign out</button>
      </header>
      <section>
        <div className="adminHeading">
          <div><p>Dr. Ravi Karad</p><h1>Appointments</h1></div>
          <strong>{bookings.length} bookings</strong>
        </div>
        {bookings.length === 0 ? (
          <div className="emptyState"><span>⌁</span><h2>No bookings yet</h2><p>New patient bookings will appear here.</p></div>
        ) : (
          <div className="tableWrap">
            <table>
              <thead><tr><th>ID</th><th>Patient</th><th>Phone</th><th>Service</th><th>Visit</th><th>Date / Time</th><th>Fee</th><th>Status</th></tr></thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id}>
                    <td>{booking.id}</td><td>{booking.patient}</td><td>{booking.phone}</td><td>{booking.service}</td>
                    <td>{booking.visit}</td><td>{booking.date}<br />{booking.time}</td><td>₹{booking.amount}</td>
                    <td><select value={booking.status} onChange={(event) => updateStatus(booking.id, event.target.value)}>
                      <option>Payment pending</option><option>Confirmed</option><option>Completed</option><option>Cancelled</option><option>Payment setup required</option>
                    </select></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </main>
  );
}
