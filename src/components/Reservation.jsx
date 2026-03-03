import React, { useState } from "react";

function Reservation() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section className="reservation" id="reservation">
      <h2>Book a Table</h2>

      {submitted ? (
        <p className="success">Reservation Submitted Successfully!</p>
      ) : (
        <form onSubmit={handleSubmit}>
          <input type="text" placeholder="Your Name" required />
          <input type="date" required />
          <input type="time" required />
          <input type="number" placeholder="Guests" required />
          <button type="submit">Reserve Now</button>
        </form>
      )}
    </section>
  );
}

export default Reservation;