import { useEffect, useState } from "react";
import "./App.css";
import heroImage from "./hero.png";
import { Typewriter } from "react-simple-typewriter";
import { FaInstagram, FaFacebookF, FaTwitter } from "react-icons/fa";
import "@fontsource/poppins/600.css";
import "@fontsource/poppins/400.css";

function App() {
  const [loading, setLoading] = useState(true);
  const [activeProject, setActiveProject] = useState(null);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2500);

    const glow = document.querySelector(".cursor-glow");

    window.addEventListener("mousemove", (e) => {
      if (glow) {
        glow.style.left = e.clientX + "px";
        glow.style.top = e.clientY + "px";
      }
    });
  }, []);

  if (loading) {
    return (
      <div className="loader">
        <h1 className="loader-text">
          Welcome to <span>Prime Design</span>
        </h1>
      </div>
    );
  }

  return (
    <div className="main">

      {/* Cursor Glow */}
      <div className="cursor-glow"></div>

      {/* Original Blob Background */}
      <div className="blob blob1"></div>
      <div className="blob blob2"></div>

      {/* Navbar */}
      <nav className="navbar">
        <h2 className="logo">PRIME DESIGN</h2>
        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#work">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      {/* Hero */}
      <section className="hero" id="home">
        <div className="left">
          <h1>
            We Create{" "}
            <span>
              <Typewriter
                words={["Modern Websites", "Premium Branding", "Creative Designs"]}
                loop
                cursor
              />
            </span>
          </h1>

          <p>
            A modern digital studio crafting premium brand
            experiences with creativity & innovation.
          </p>

          <button className="primary-btn">Explore Now</button>
        </div>

        <div className="right">
          <div className="image-3d">
            <img src={heroImage} alt="hero" />
          </div>
        </div>
      </section>

      {/* Work */}
      <section className="work" id="work">
        <h2>Our Work</h2>

        <div className="work-grid">
          <div className="card" onClick={() => setActiveProject("Logo Design")}>
            Logo Design
          </div>

          <div className="card" onClick={() => setActiveProject("UI/UX Design")}>
            UI/UX Design
          </div>

          <div className="card" onClick={() => setActiveProject("Social Media Ads")}>
            Social Media Ads
          </div>

          <div className="card" onClick={() => setActiveProject("Brand Identity")}>
            Brand Identity
          </div>
        </div>
      </section>

      {/* Modal */}
      {activeProject && (
        <div className="modal">
          <div className="modal-content">
            <h2>{activeProject}</h2>
            <p>
              We deliver high-quality professional solutions including strategy,
              branding, research and complete execution.
            </p>
            <button onClick={() => setActiveProject(null)}>Close</button>
          </div>
        </div>
      )}

      {/* About */}
      <section className="about" id="about">
        <h2>About Us</h2>
        <p>
          Prime Design is a creative digital agency focused on
          delivering modern and powerful brand experiences.
          We transform ideas into stunning visuals and websites.
        </p>
      </section>

      {/* Contact */}
      <section className="contact" id="contact">
        <h2>Follow Us</h2>

        <div className="social-icons">
          <a href="https://instagram.com/YOUR_ID" target="_blank" rel="noreferrer">
            <FaInstagram />
          </a>

          <a href="https://facebook.com/YOUR_ID" target="_blank" rel="noreferrer">
            <FaFacebookF />
          </a>

          <a href="https://twitter.com/YOUR_ID" target="_blank" rel="noreferrer">
            <FaTwitter />
          </a>
        </div>
      </section>
    </div>
  );
}

export default App;