
import React, { useState, useEffect } from "react";
import "./Home.css";

const Home = () => {
  const headings = [
    "The best  way to find Roommates",
    "The best  way to find Flats",
    "The best  way to find PGs",
  ];

  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % headings.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const words = headings[index].split(" ");
  const lastWord = words.pop();
  const firstPart = words.join(" ");

  const handleSearchClick = () => {
    const section = document.getElementById("section1"); 
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="home-container">
      <nav className="navbar">
        <div className="logo">
          <img src="logo_mycozi.png" alt="MyCozi Logo" />
        </div>
        <div className="nav-links">
          <a href="#">Apartments</a>
          <a href="#">Roommates</a>
          <button className="login-btn">Log In</button>
          <button className="signup-btn">Sign Up</button>
        </div>
      </nav>

      <div className="hero">
        <h1>
          {firstPart} <span className="highlight">{lastWord}</span>
        </h1>
        <p>
          MyCozi connects you to millions of people that are looking for
          roommates and posting rooms, PGs you can’t <br /> find anywhere else.
          Stop stressing and let us help you find the right fit.
        </p>

        <div className="search-bar">
          <div className="search-field">
            <label>Looking For</label>
            <select>
              <option>Roommate</option>
              <option>Apartment</option>
              <option>PG</option>
            </select>
          </div>

          <div className="search-field">
            <label>Location</label>
            <select>
              <option>Bangalore</option>
              <option>Delhi</option>
              <option>Mumbai</option>
              <option>Pune</option>
            </select>
          </div>

          <div className="search-field">
            <label>Budget</label>
            <select>
              <option>5k - 10k</option>
              <option>10k - 20k</option>
              <option>20k - 30k</option>
            </select>
          </div>

          <button className="search-btn" onClick={handleSearchClick}>Search</button>
        </div>
      </div>

      <div className="city-bg">
        <img src="bgimage.png" alt="City Background" />
      </div>
    </div>
  );
};

export default Home;
