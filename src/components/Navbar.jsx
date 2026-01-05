import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo + Title */}
      <div className="nav-left">
        <img src="NJ1.png" alt="NJ Animal Rescue Logo" className="logo"/>
        <h4>NJ Animal Rescue</h4>
        
      </div>

      {/* Menu */}
      <ul>
        <li><NavLink to="/">Home</NavLink></li>
        <li><NavLink to="/what-we-do">What We Do</NavLink></li>
        <li><NavLink to="/services">Services</NavLink></li>
        <li><NavLink to="/products">Products</NavLink></li>
        <li><NavLink to="/contact">Contact</NavLink></li>
      </ul>
    </nav>
  );
}

export default Navbar;
