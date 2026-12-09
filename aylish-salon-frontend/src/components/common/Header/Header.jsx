import {useState} from "react";
import {Menu,X} from "lucide-react";
import { NavLink, useNavigate } from "react-router-dom";
import "./Header.css";
import logo from "../../../assets/logo.png";

const Header = () => {
  const navigate = useNavigate();
  const [open,setOpen]=useState(false);

  return (
    <header className="site-header">
      <div className="header-container">

        {/* LOGO ONLY */}
        <button className="header-logo" onClick={() => navigate("/")} aria-label="Aylish home">
          <img src={logo} alt="Aylish Salon" /><span className="brand-word">AYLISH<small>SALON & BEAUTY</small></span>
        </button>

        {/* NAV */}
        <button type="button" className="header-menu-toggle" aria-label={open?"Close menu":"Open menu"} aria-expanded={open} aria-controls="site-navigation" onClick={()=>setOpen(v=>!v)}>{open?<X/>:<Menu/>}</button>
        <nav id="site-navigation" className={"header-nav"+(open?" is-open":"")} onClick={()=>setOpen(false)}>
          <NavLink to="/">Home</NavLink>
          <NavLink to="/services">Services</NavLink>
          <NavLink to="/packages">Packages</NavLink>
          <NavLink to="/gallery">Gallery</NavLink>
          <NavLink to="/contact">Contact</NavLink>
          <NavLink to="/appointment">Book Now</NavLink>
        </nav>

        {/* CALL BUTTON */}
        <button
          className="call-btn"
          onClick={() => window.open("tel:+919935562426")}
        >
          Call Now
        </button>

      </div>
    </header>
  );
};

export default Header;
