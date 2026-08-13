import React from "react";
import { FaGraduationCap, FaUsers, FaLightbulb } from "react-icons/fa";

function About() {
  return (
    <section className="page-section py-5">
      <div className="container">

        {/* Page Heading */}
        <div className="page-heading text-center mb-5">
          <span className="text-primary fw-bold">ABOUT ZHAHI</span>

          <h1 className="fw-bold mt-2">
            Education for Tomorrow
          </h1>

          <p className="text-muted">
            Building knowledge, skills and confidence
            for the next generation.
          </p>
        </div>

        {/* About Content */}
        <div className="row align-items-center g-5">

          {/* Left Side */}
          <div className="col-lg-6">
            <div
              className="about-image d-flex flex-column justify-content-center align-items-center text-center"
              style={{
                minHeight: "350px",
                background:
                  "linear-gradient(135deg, #000000, #000000)",
                borderRadius: "20px",
                color: "white",
                padding: "40px",
              }}
            >
              <FaGraduationCap size={90} />

              <h2 className="fw-bold mt-3">
                ZHAHI
              </h2>

              <p className="mb-0">
                Smart College
              </p>
            </div>
          </div>

          {/* Right Side */}
          <div className="col-lg-6">

            <h2 className="fw-bold mb-4">
              Inspiring Students to Achieve More
            </h2>

            <p className="text-muted">
              ZHAHI Smart College is committed to providing
              high-quality education combined with practical
              learning and modern technology.
            </p>

            <p className="text-muted">
              Our academic programs are designed to help
              students develop technical expertise,
              communication skills and industry readiness.
            </p>

            {/* Points */}
            <div className="about-points mt-4">

              <div className="d-flex align-items-center mb-3">
                <FaGraduationCap
                  className="text-primary me-3"
                  size={25}
                />

                <span className="fw-semibold">
                  Quality Education
                </span>
              </div>

              <div className="d-flex align-items-center mb-3">
                <FaUsers
                  className="text-primary me-3"
                  size={25}
                />

                <span className="fw-semibold">
                  Experienced Faculty
                </span>
              </div>

              <div className="d-flex align-items-center mb-3">
                <FaLightbulb
                  className="text-primary me-3"
                  size={25}
                />

                <span className="fw-semibold">
                  Innovation & Technology
                </span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default About;