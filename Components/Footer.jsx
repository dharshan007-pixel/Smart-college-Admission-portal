import { Link } from "react-router-dom";
import {
  FaGraduationCap,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaTwitter
} from "react-icons/fa";

function Footer() {
  return (
    <footer className="zhahi-footer">

      <div className="container py-5">

        <div className="row g-4">

          <div className="col-lg-4">

            <div className="d-flex align-items-center mb-3">

              <div className="footer-icon">
                <FaGraduationCap />
              </div>

              <div className="ms-2">
                <h4 className="mb-0">ZHAHI</h4>
                <small>Smart College</small>
              </div>

            </div>

            <p>
              Empowering students with quality education,
              modern technology and opportunities for a
              successful future.
            </p>

            <div className="social-icons">

              <a href="#">
                <FaFacebook />
              </a>

              <a href="#">
                <FaInstagram />
              </a>

              <a href="#">
                <FaLinkedin />
              </a>

              <a href="#">
                <FaTwitter />
              </a>

            </div>

          </div>

          <div className="col-lg-2 col-md-4">

            <h5>Quick Links</h5>

            <Link to="/">Home</Link>
            <Link to="/courses">Courses</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>

          </div>

          <div className="col-lg-3 col-md-4">

            <h5>Admissions</h5>

            <Link to="/admission">Apply Online</Link>
            <Link to="/courses">Programs</Link>
            <Link to="/login">Student Login</Link>
            <Link to="/login">Admin Login</Link>

          </div>

          <div className="col-lg-3 col-md-4">

            <h5>Contact</h5>

            <p>📍 Chennai, Tamil Nadu</p>
            <p>📞 +91 98765 43210</p>
            <p>✉️ admissions@zhahi.edu</p>

          </div>

        </div>

      </div>

      <div className="footer-bottom">
        <div className="container text-center">
          © 2026 ZHAHI Smart College. All Rights Reserved.
        </div>
      </div>

    </footer>
  );
}

export default Footer;