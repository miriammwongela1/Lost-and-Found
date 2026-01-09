import React from "react";
import { NavLink } from "react-router-dom";

function Header() {
  return (
    <header className="header">
     <img src="./logo.jpg" alt="Banner Image" className="logo"/>
    
      

      <nav className="navlinks">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/contact">Contacts</NavLink>
        <NavLink to="/signup">Sign Up</NavLink>
      </nav>
    </header>
  );
}

export default Header;
