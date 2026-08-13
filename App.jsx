import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./Components/Home";
import Courses from "./Components/Courses";
import Admission from "./Components/Admission";
import About from "./Components/About";
import Contact from "./Components/Contuct";
import Login from "./Components/Login";
import Admin from "./Components/Admin";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/courses" element={<Courses />} />
        <Route path="/admission" element={<Admission />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<Admin />} />

        <Route
          path="*"
          element={
            <div className="container py-5 text-center">
              <h1>404</h1>
              <h3>Page Not Found</h3>
              <p>The page you are looking for does not exist.</p>
            </div>
          }
        />
      </Routes>

      <Footer />
    </BrowserRouter>
  );
}

export default App;