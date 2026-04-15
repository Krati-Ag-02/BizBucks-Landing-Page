import { useState } from "react";
import { HiMenu } from "react-icons/hi";
import "./styles.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar">
      {/* LOGO */}
      <h2 className="logo">
        BIZ<span>BUCKS</span>
      </h2>

      {/* HAMBURGER ICON */}
      <div className="hamburger" onClick={() => setOpen(!open)}>
        <HiMenu size={24} />
      </div>

      {/* NAV LINKS */}
      <ul className={`nav-links ${open ? "active" : ""}`}>
        <li><a href="#home">Home</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
  );
};

export default Navbar;