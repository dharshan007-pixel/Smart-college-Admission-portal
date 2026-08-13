import {
  FaMapMarkerAlt,
  FaPhone,
  FaEnvelope
} from "react-icons/fa";

function Contact() {
  return (
    <section className="page-section">

      <div className="container">

        <div className="page-heading">
          <span>CONTACT US</span>
          <h1>We're Here to Help</h1>
          <p>
            Have questions about admissions or courses?
            Contact our team.
          </p>
        </div>

        <div className="row g-4">

          <div className="col-lg-4">

            <div className="contact-card">

              <FaMapMarkerAlt />

              <h4>Visit Us</h4>

              <p>
                ZHAHI Smart College<br />
                Chennai, Tamil Nadu<br />
                India
              </p>

            </div>

          </div>

          <div className="col-lg-4">

            <div className="contact-card">

              <FaPhone />

              <h4>Call Us</h4>

              <p>
                +91 98765 43210<br />
                Mon - Sat
              </p>

            </div>

          </div>

          <div className="col-lg-4">

            <div className="contact-card">

              <FaEnvelope />

              <h4>Email Us</h4>

              <p>
                admissions@zhahi.edu<br />
                support@zhahi.edu
              </p>

            </div>

          </div>

        </div>

        <div className="contact-form mt-5">

          <h3>Send Us a Message</h3>

          <form>

            <div className="row g-3">

              <div className="col-md-6">
                <input
                  className="form-control"
                  placeholder="Your Name"
                />
              </div>

              <div className="col-md-6">
                <input
                  type="email"
                  className="form-control"
                  placeholder="Your Email"
                />
              </div>

              <div className="col-12">
                <input
                  className="form-control"
                  placeholder="Subject"
                />
              </div>

              <div className="col-12">
                <textarea
                  className="form-control"
                  rows="5"
                  placeholder="Your Message"
                />
              </div>

              <div className="col-12">
                <button className="btn btn-primary rounded-pill px-5">
                  Send Message
                </button>
              </div>

            </div>

          </form>

        </div>

      </div>

    </section>
  );
}

export default Contact;