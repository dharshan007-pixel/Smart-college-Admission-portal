import { Link } from "react-router-dom";

import {
  FaGraduationCap,
  FaLaptopCode,
  FaRobot,
  FaDatabase,
  FaArrowRight,
  FaCheckCircle
} from "react-icons/fa";

function Home() {
  return (
    <>
      {/* HERO */}

      <section className="hero-section">

        <div className="container">

          <div className="row align-items-center min-vh-75">

            <div className="col-lg-7">

              <span className="hero-badge">
                🎓 Admissions Open 2026
              </span>

              <h1>
                Build Your
                <span> Future </span>
                With ZHAHI
              </h1>

              <p className="hero-text">
                Discover quality education, modern technology
                and career-focused programs designed to prepare
                you for tomorrow.
              </p>

              <div className="hero-buttons">

                <Link
                  to="/admission"
                  className="btn btn-warning btn-lg rounded-pill px-4 me-2"
                >
                  Apply for Admission
                  <FaArrowRight className="ms-2" />
                </Link>

                <Link
                  to="/courses"
                  className="btn btn-outline-light btn-lg rounded-pill px-4"
                >
                  Explore Courses
                </Link>

              </div>

              <div className="hero-features mt-4">

                <span>
                  <FaCheckCircle />
                  Online Application
                </span>

                <span>
                  <FaCheckCircle />
                  Easy Admission
                </span>

                <span>
                  <FaCheckCircle />
                  Career Support
                </span>

              </div>

            </div>

            <div className="col-lg-5">

              <div className="hero-card">

                <FaGraduationCap className="hero-graduation-icon" />

                <h3>Start Your Journey</h3>

                <p>
                  Take the first step toward your dream career.
                </p>

                <div className="hero-card-info">
                  <strong>2026</strong>
                  <span>Admission Session</span>
                </div>

                <Link
                  to="/admission"
                  className="btn btn-primary w-100 rounded-pill"
                >
                  Apply Now
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* STATS */}

      <section className="stats-section">

        <div className="container">

          <div className="row g-3">

            <div className="col-md-3">
              <div className="stat-card">
                <h2>10+</h2>
                <p>Programs</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="stat-card">
                <h2>50+</h2>
                <p>Faculty Members</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="stat-card">
                <h2>5000+</h2>
                <p>Students</p>
              </div>
            </div>

            <div className="col-md-3">
              <div className="stat-card">
                <h2>95%</h2>
                <p>Placement Support</p>
              </div>
            </div>

          </div>

        </div>

      </section>


      {/* COURSES */}

      <section className="section-padding">

        <div className="container">

          <div className="section-heading">

            <span>ACADEMIC PROGRAMS</span>

            <h2>
              Choose Your
              <strong> Career Path</strong>
            </h2>

            <p>
              Industry-focused programs designed to develop
              your technical and professional skills.
            </p>

          </div>

          <div className="row g-4">

            <div className="col-lg-4">

              <div className="course-card">

                <div className="course-icon blue">
                  <FaLaptopCode />
                </div>

                <h4>Computer Science</h4>

                <p>
                  Learn programming, software development,
                  web technologies and modern computing.
                </p>

                <Link to="/courses">
                  Explore Program <FaArrowRight />
                </Link>

              </div>

            </div>

            <div className="col-lg-4">

              <div className="course-card">

                <div className="course-icon purple">
                  <FaRobot />
                </div>

                <h4>Artificial Intelligence</h4>

                <p>
                  Explore machine learning, AI, automation
                  and intelligent software systems.
                </p>

                <Link to="/courses">
                  Explore Program <FaArrowRight />
                </Link>

              </div>

            </div>

            <div className="col-lg-4">

              <div className="course-card">

                <div className="course-icon orange">
                  <FaDatabase />
                </div>

                <h4>AI & Data Science</h4>

                <p>
                  Develop skills in data analytics, AI,
                  statistics and data-driven decision making.
                </p>

                <Link to="/courses">
                  Explore Program <FaArrowRight />
                </Link>

              </div>

            </div>

          </div>

        </div>

      </section>


      {/* PROCESS */}

      <section className="process-section">

        <div className="container">

          <div className="section-heading light">

            <span>ADMISSION PROCESS</span>

            <h2>
              Start Your Journey
              <strong> In 4 Steps</strong>
            </h2>

          </div>

          <div className="row g-4">

            {[
              ["01", "Register", "Create your account"],
              ["02", "Apply", "Complete application"],
              ["03", "Documents", "Upload documents"],
              ["04", "Confirm", "Track your admission"]
            ].map((item) => (

              <div className="col-md-3" key={item[0]}>

                <div className="process-card">

                  <div className="process-number">
                    {item[0]}
                  </div>

                  <h4>{item[1]}</h4>

                  <p>{item[2]}</p>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>


      {/* CTA */}

      <section className="cta-section">

        <div className="container text-center">

          <FaGraduationCap className="cta-icon" />

          <h2>
            Ready to Start Your College Journey?
          </h2>

          <p>
            Applications for the 2026 academic year are open.
          </p>

          <Link
            to="/admission"
            className="btn btn-warning btn-lg rounded-pill px-5"
          >
            Apply Now
          </Link>

        </div>

      </section>

    </>
  );
}

export default Home;