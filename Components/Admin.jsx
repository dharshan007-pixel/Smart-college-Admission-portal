import { useEffect, useState } from "react";
import axios from "axios";
import {
  FaUsers,
  FaTrash,
  FaSync,
  FaCheck,
  FaTimes
} from "react-icons/fa";

function Admin() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // GET ALL APPLICATIONS
  const fetchStudents = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://127.0.0.1:8000/applications"
      );

      console.log("Applications from FastAPI:", response.data);

      if (Array.isArray(response.data)) {
        setStudents(response.data);
      } else {
        setStudents([]);
        setError("Invalid data received from backend.");
      }
    } catch (err) {
      console.error("FastAPI error:", err);

      if (err.response) {
        setError(
          `Backend error ${err.response.status}: ${
            err.response.data?.detail || "Request failed"
          }`
        );
      } else {
        setError(
          "Cannot connect to FastAPI backend. Make sure FastAPI is running."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  // LOAD DATA WHEN ADMIN PAGE OPENS
  useEffect(() => {
    fetchStudents();
  }, []);

  // APPROVE APPLICATION
  const approveStudent = async (id) => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/applications/${id}/approve`
      );

      alert("Application approved successfully.");

      fetchStudents();
    } catch (err) {
      console.error(err);

      alert(
        `Approve failed: ${
          err.response?.data?.detail || "Server error"
        }`
      );
    }
  };

  // REJECT APPLICATION
  const rejectStudent = async (id) => {
    try {
      await axios.put(
        `http://127.0.0.1:8000/applications/${id}/reject`
      );

      alert("Application rejected.");

      fetchStudents();
    } catch (err) {
      console.error(err);

      alert(
        `Reject failed: ${
          err.response?.data?.detail || "Server error"
        }`
      );
    }
  };

  // DELETE APPLICATION
  const deleteStudent = async (id) => {
    if (!window.confirm("Delete this application?")) {
      return;
    }

    try {
      await axios.delete(
        `http://127.0.0.1:8000/applications/${id}`
      );

      setStudents((current) =>
        current.filter((student) => student.id !== id)
      );

      alert("Application deleted successfully.");
    } catch (err) {
      console.error(err);

      alert(
        `Delete failed: ${
          err.response?.data?.detail || "Server error"
        }`
      );
    }
  };

  return (
    <section className="admin-section">
      <div className="container-fluid">

        {/* HEADER */}
        <div className="admin-header d-flex justify-content-between align-items-center mb-4">
          <div>
            <span className="text-primary fw-bold">
              ADMINISTRATION
            </span>

            <h1>Admission Dashboard</h1>

            <p>
              Manage student applications and admissions.
            </p>
          </div>

          <button
            className="btn btn-primary rounded-pill px-4"
            onClick={fetchStudents}
          >
            <FaSync className="me-2" />
            Refresh
          </button>
        </div>

        {/* ERROR */}
        {error && (
          <div className="alert alert-danger">
            <strong>Error:</strong> {error}
          </div>
        )}

        {/* STAT CARDS */}
        <div className="row g-4 mb-4">

          <div className="col-md-4">
            <div className="admin-stat p-4 shadow-sm rounded">
              <div>
                <span>Total Applications</span>
                <h2>{students.length}</h2>
              </div>

              <FaUsers size={35} />
            </div>
          </div>

          <div className="col-md-4">
            <div className="admin-stat green p-4 shadow-sm rounded">
              <div>
                <span>Applications</span>
                <h2>{students.length}</h2>
              </div>

              <FaUsers size={35} />
            </div>
          </div>

          <div className="col-md-4">
            <div className="admin-stat orange p-4 shadow-sm rounded">
              <div>
                <span>System Status</span>
                <h2>Online</h2>
              </div>

              <span className="status-dot"></span>
            </div>
          </div>

        </div>

        {/* TABLE */}
        <div className="admin-table-card shadow-sm rounded">

          <div className="table-header p-4">
            <h4>Student Applications</h4>

            <p>
              Recent admission applications
            </p>
          </div>

          {loading ? (
            <div className="text-center py-5">

              <div className="spinner-border text-primary"></div>

              <p className="mt-3">
                Loading applications...
              </p>

            </div>
          ) : students.length === 0 ? (

            <div className="empty-state text-center py-5">

              <FaUsers size={50} />

              <h4 className="mt-3">
                No Applications
              </h4>

              <p>
                Student applications will appear here.
              </p>

            </div>

          ) : (

            <div className="table-responsive">

              <table className="table table-hover admin-table">

                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Student</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Course</th>
                    <th>Gender</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>

                  {students.map((student) => (

                    <tr key={student.id}>

                      <td>
                        #{student.id}
                      </td>

                      <td>
                        <strong>
                          {student.name}
                        </strong>
                      </td>

                      <td>
                        {student.email}
                      </td>

                      <td>
                        {student.phone}
                      </td>

                      <td>
                        <span className="course-badge">
                          {student.course}
                        </span>
                      </td>

                      <td>
                        {student.gender}
                      </td>

                      <td>

                        <span
                          className={
                            student.status === "Approved"
                              ? "badge bg-success"
                              : student.status === "Rejected"
                              ? "badge bg-danger"
                              : "badge bg-warning text-dark"
                          }
                        >
                          {student.status || "Pending"}
                        </span>

                      </td>

                      <td>

                        <button
                          className="btn btn-sm btn-success me-2"
                          title="Approve"
                          onClick={() =>
                            approveStudent(student.id)
                          }
                        >
                          <FaCheck />
                        </button>

                        <button
                          className="btn btn-sm btn-warning me-2"
                          title="Reject"
                          onClick={() =>
                            rejectStudent(student.id)
                          }
                        >
                          <FaTimes />
                        </button>

                        <button
                          className="btn btn-sm btn-danger"
                          title="Delete"
                          onClick={() =>
                            deleteStudent(student.id)
                          }
                        >
                          <FaTrash />
                        </button>

                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>
          )}

        </div>

      </div>
    </section>
  );
}

export default Admin;