import { Link } from "react-router-dom";
import { FaGraduationCap, FaUserShield } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark zhahi-navbar sticky-top">
      <div className="container">

        <Link className="navbar-brand d-flex align-items-center" to="/">
          <div className="brand-icon">
            <FaGraduationCap />
          </div>

          <div className="ms-2">
            <div className="brand-name">ZHAHI</div>
            <small>Smart College</small>
          </div>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div
          className="collapse navbar-collapse"
          id="navbarMenu"
        >
          <ul className="navbar-nav ms-auto align-items-lg-center">

            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/courses">
                Courses
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/about">
                About
              </Link>
            </li>

            <li className="nav-item">
              <Link className="nav-link" to="/contact">
                Contact
              </Link>
            </li>

            <li className="nav-item ms-lg-3">
              <Link
                className="btn btn-warning rounded-pill px-4"
                to="/admission"
              >
                Apply Now
              </Link>
            </li>

            <li className="nav-item ms-lg-2">
              <Link
                className="nav-link admin-link"
                to="/login"
              >
                <FaUserShield className="me-1" />
                Login
              </Link>
            </li>

          </ul>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;