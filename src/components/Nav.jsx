import { Link, NavLink } from "react-router-dom";
import { useFavorites } from "../context/FavoritesContext";
import { FaStar, FaFilm, FaHome, FaInfoCircle } from "react-icons/fa";
import { useEffect } from 'react';

export default function Nav() {
  const { favorites } = useFavorites();

  // Add padding to body to account for fixed navbar
  useEffect(() => {
    document.body.classList.add('has-fixed-navbar');
    return () => {
      document.body.classList.remove('has-fixed-navbar');
    };
  }, []);

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark shadow-lg fixed-top mb-4">
      <div className="container">
        {/* Brand */}
        <Link className="navbar-brand d-flex align-items-center" to="/">
          <FaFilm className="me-2 " style={{color:"#d70913"}} />
          <span className="fw-bold">MovieApp</span>
        </Link>

        {/* Mobile Toggler */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navigation Links */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav me-auto mb-2 mb-lg-0 gap-2 gap-lg-3">
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => 
                  `nav-link d-flex align-items-center ${isActive ? 'active' : ''}`
                } 
                to="/"
              >
                <FaHome className="me-1" />
                <span>Home</span>
              </NavLink>
            </li>
            
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => 
                  `nav-link d-flex align-items-center ${isActive ? 'active' : ''}`
                } 
                to="/movies"
              >
                <FaFilm className="me-1" />
                <span>Movies</span>
              </NavLink>
            </li>
            
            <li className="nav-item position-relative">
              <NavLink 
                className={({ isActive }) => 
                  `nav-link d-flex align-items-center ${isActive ? 'active' : ''}`
                } 
                to="/favorites"
              >
                <FaStar className="me-1 text-warning" />
                <span>Favorites</span>
                {/* {favorites.length > 0 && (
                  <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                    {favorites.length}
                  </span>
                )} */}
              </NavLink>
            </li>
            
            <li className="nav-item">
              <NavLink 
                className={({ isActive }) => 
                  `nav-link d-flex align-items-center ${isActive ? 'active' : ''}`
                } 
                to="/about"
              >
                <FaInfoCircle className="me-1" />
                <span>About</span>
              </NavLink>
            </li>
          </ul>

          {/* Search Form */}
          <form className="d-flex" role="search">
            <input
              className="form-control me-2"
              type="search"
              placeholder="Search movies..."
              aria-label="Search"
            />
            <button className="btn" type="submit" style={{ backgroundColor: "#d70913", color: "white", border: "none", borderRadius: "4px", padding: "6px 12px", marginLeft: "5px", fontSize: "0.875rem", fontWeight: "500", cursor: "pointer", transition: "background-color 0.2s ease" }}>
              Search
            </button>
          </form>
        </div>
      </div>
    </nav>
  );
}