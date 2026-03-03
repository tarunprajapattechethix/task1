import React from "react";
import coffee from "/images/Masala.jpeg";
import burger from "/images/burger.jpeg";
import pasta from "/images/pasta.jpeg";

function Menu() {
  return (
    <section className="menu" id="menu">
      <h2>Our Special Menu</h2>

      <div className="menu-container">

        <div className="menu-card">
          <img src={coffee} alt="Coffee" />
          <h3>Premium Coffee</h3>
          <p>Freshly brewed rich aroma coffee.</p>
        </div>

        <div className="menu-card">
          <img src={burger} alt="Burger" />
          <h3>Cheese Burger</h3>
          <p>Juicy grilled burger with cheese.</p>
        </div>

        <div className="menu-card">
          <img src={pasta} alt="Pasta" />
          <h3>Italian Pasta</h3>
          <p>Creamy white sauce pasta special.</p>
        </div>

      </div>
    </section>
  );
}

export default Menu;