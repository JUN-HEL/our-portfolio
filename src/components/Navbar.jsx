import { useState } from "react";
import "./Navbar.css";

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <nav className="navbar">
            <div className="logo">✦ DevBoomi</div>

            <ul className={`nav-links ${menuOpen ? "active" : ""}`}>
                <li>Home</li>
                <li>Services</li>
                <li>Work</li>
                <li>About</li>
                <li>Contact</li>
            </ul>

            <button className="nav-btn desktop-btn">Let’s Talk</button>

            <div
                className={`hamburger ${menuOpen ? "open" : ""}`}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                <span></span>
                <span></span>
                <span></span>
            </div>
        </nav>
    );
}

export default Navbar;
