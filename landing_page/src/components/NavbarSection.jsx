import { Navbar, Nav, Button } from "react-bootstrap";
import { motion } from "framer-motion";
import { useState } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";
import Logo from "../assets/logo-light.png";
import LogoDark from "../assets/logo-dark.png"; // Add this dark version of logo

const NavbarSection = ({ textColor = "white" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isButtonHovered, setIsButtonHovered] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleScrollClick = (e, target) => {
    e.preventDefault();
    
    // If not on home page, navigate to home first
    if (location.pathname !== "/") {
      navigate("/");
      setTimeout(() => {
        const element = document.querySelector(target);
        if (element) {
          element.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      }, 100);
    } else {
      const element = document.querySelector(target);
      if (element) {
        element.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
    setIsOpen(false);
  };

  const handleLogoClick = (e) => {
    e.preventDefault();
    navigate("/");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Determine button styles based on text color
  const getButtonStyles = () => {
    if (textColor === "white") {
      return {
        backgroundColor: isButtonHovered ? "#f0f0f0" : "#fff",
        color: "#000",
        border: "none",
        fontWeight: "600",
        transition: "all 0.3s ease"
      };
    } else {
      return {
        backgroundColor: isButtonHovered ? "#2a2a3e" : "#1a1a2e",
        color: "#fff",
        border: "none",
        fontWeight: "600",
        transition: "all 0.3s ease"
      };
    }
  };

  // Select logo based on text color
  const logoSrc = textColor === "white" ? Logo : LogoDark;

  return (
    <Navbar 
      expand="lg" 
      className="custom-navbar" 
      expanded={isOpen}
      // style={{ background: textColor === "white" ? "transparent" : "#f0f0f0" }}
    >
      <div className="container">
        {/* Logo with Image and Text */}
        <Navbar.Brand
          as={motion.a}
          href="/"
          onClick={handleLogoClick}
          className="d-flex align-items-center"
          style={{ cursor: "pointer" }}
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src={logoSrc}
            alt="WriteOffGenie Logo"
            style={{ 
              width: "40px", 
              height: "40px", 
              marginRight: "10px",
              objectFit: "contain",
              
            }}
          />
          <span 
            style={{ 
              color: textColor,
              fontSize: "1.3rem",
              fontWeight: "400",
              letterSpacing: "-0.5px"
            }}
          >
            WriteOffGenie
          </span>
        </Navbar.Brand>

        {/* Toggle */}
        <Navbar.Toggle
          as={motion.button}
          onClick={() => setIsOpen(!isOpen)}
          className="custom-toggle"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 10 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <div className={`hamburger ${isOpen ? "open" : ""}`}>
            <span style={{ backgroundColor: textColor }}></span>
            <span style={{ backgroundColor: textColor }}></span>
            <span style={{ backgroundColor: textColor }}></span>
          </div>
        </Navbar.Toggle>

        <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
          <Nav className="align-items-center gap-3">
            {/* Features - Scroll Link */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <Nav.Link
                href="#features"
                className="nav-link-item"
                style={{ color: textColor }}
                onClick={(e) => handleScrollClick(e, "#features")}
              >
                Features
              </Nav.Link>
            </motion.div>

            {/* Support - Navigate Link */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Nav.Link
                as={Link}
                to="/support"
                className="nav-link-item"
                style={{ color: textColor }}
                onClick={() => setIsOpen(false)}
              >
                Support
              </Nav.Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Nav.Link
                as={Link}
                to="/cpa"
                className="nav-link-item"
                style={{ color: textColor }}
                onClick={() => setIsOpen(false)}
              >
                CPA
              </Nav.Link>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <Nav.Link
                as={Link}
                to="/cpa"
                className="nav-link-item"
                style={{ color: textColor }}
                onClick={() => setIsOpen(false)}
              >
                CPA Login
              </Nav.Link>
            </motion.div>

            {/* Download Button */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <Button
                size="sm"
                className="download-btn"
                style={getButtonStyles()}
                onMouseEnter={() => setIsButtonHovered(true)}
                onMouseLeave={() => setIsButtonHovered(false)}
                onClick={() => {
                  navigate("/download");
                  setIsOpen(false);
                }}
              >
                Download App
              </Button>
            </motion.div>
          </Nav>
        </Navbar.Collapse>
      </div>
    </Navbar>
  );
};

export default NavbarSection;