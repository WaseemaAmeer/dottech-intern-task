import { Link } from "react-router-dom";
import "../App.css"; // make sure your CSS file is imported

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="navbar-container">
       
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to={`/category/${encodeURIComponent("men's clothing")}`}>Men's Clothing</Link></li>
          <li><Link to={`/category/${encodeURIComponent("women's clothing")}`}>Women's Clothing</Link></li>
        </ul>
      </div>
    </nav>
  );
}
