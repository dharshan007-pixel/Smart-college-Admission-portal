import { Link } from "react-router-dom";
import {
  FaLaptopCode,
  FaRobot,
  FaDatabase,
  FaMobileAlt,
  FaCloud,
  FaArrowRight
} from "react-icons/fa";

function Courses() {
  const courses = [
    {
      icon: <FaLaptopCode />,
      title: "B.E. Computer Science",
      duration: "4 Years",
      description:
        "Build strong skills in programming, software engineering, databases and web technologies.",
      color: "blue"
    },
    {
      icon: <FaRobot />,
      title: "B.Tech AI & Machine Learning",
      duration: "4 Years",
      description:
        "Learn artificial intelligence, machine learning, deep learning and intelligent systems.",
      color: "purple"
    },
    {
      icon: <FaDatabase />,
      title: "B.Tech AI & Data Science",
      duration: "4 Years",
      description:
        "Master data analytics, artificial intelligence, statistics and data visualization.",
      color: "orange"
    },
    {
      icon: <FaMobileAlt />,
      title: "Computer Applications",
      duration: "3 Years",
      description:
        "Develop practical skills in application development and modern computing.",
      color: "green"
    },
    {
      icon: <FaCloud />,
      title: "Cloud Computing",
      duration: "4 Years",
      description:
        "Learn cloud platforms, DevOps, virtualization and distributed systems.",
      color: "red"
    }
  ];

  return (
    <section className="page-section">
      <div className="container">

        <div className="page-heading">
          <span>ACADEMIC PROGRAMS</span>

          <h1>Explore Our Courses</h1>

          <p>
            Choose a program that matches your interests
            and career goals.
          </p>
        </div>

        <div className="row g-4">

          {courses.map((course, index) => (
            <div
              className="col-lg-4 col-md-6"
              key={index}
            >
              <div className="course-page-card">

                <div className={`course-icon ${course.color}`}>
                  {course.icon}
                </div>

                <span className="duration">
                  {course.duration}
                </span>

                <h3>{course.title}</h3>

                <p>{course.description}</p>

                <Link to="/admission">
                  Apply for this course
                  <FaArrowRight className="ms-2" />
                </Link>

              </div>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Courses;