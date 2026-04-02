import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
    return (
        <div className="nav-wrapper">
        <nav className="nav-pill">

            <Link to="/" className="nav-item active">Home</Link>
            <Link to="/team" className="nav-item">Team</Link>
            <Link to="/contact" className="nav-item">Contact</Link>

        </nav>
        </div>
    );
}

export default Navbar;