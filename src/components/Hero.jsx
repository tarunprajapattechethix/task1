import React from "react";
import hero from "/images/rest.jpeg";

function Hero() {
  return (
    <section
      className="hero"
      id="home"
      style={{ backgroundImage: `url(${hero})` }}
    >
      <div className="hero-content">
        <h1>Welcome to Cafe Delight</h1>
        <p>Fresh Coffee & Delicious Meals Everyday</p>
        <button>View Menu</button>
      </div>
    </section>
  );
}

export default Hero;