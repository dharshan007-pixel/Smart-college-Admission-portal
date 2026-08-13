import { useNavigate } from "react-router-dom";
import { FaUserShield, FaLock } from "react-icons/fa";

function Login() {

  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    // Temporary frontend login
    // Connect this to FastAPI authentication later.
    navigate("/admin");
  };

  return (
    <section className="login-section">

      <div className="login-card">

        <div className="login-icon">
          <FaUserShield />
        </div>

        <h2>Admin Login</h2>

        <p>
          Sign in to manage admission applications
        </p>

        <form onSubmit={handleLogin}>

          <div className="input-group mb-3">

            <span className="input-group-text">
              <FaUserShield />
            </span>

            <input
              type="text"
              className="form-control"
              placeholder="Username"
              required
            />

          </div>

          <div className="input-group mb-4">

            <span className="input-group-text">
              <FaLock />
            </span>

            <input
              type="password"
              className="form-control"
              placeholder="Password"
              required
            />

          </div>

          <button
            className="btn btn-primary w-100 rounded-pill py-2"
          >
            Login
          </button>

        </form>

      </div>

    </section>
  );
}

export default Login;