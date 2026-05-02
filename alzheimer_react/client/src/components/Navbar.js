import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";

const styles = {
  nav: {
    position: "sticky", top: 0, zIndex: 100,
    borderBottom: "1px solid rgba(255,255,255,0.06)",
    backdropFilter: "blur(20px)",
    backgroundColor: "rgba(8,8,15,0.85)",
    padding: "0 2rem",
  },
  inner: {
    maxWidth: 1100, margin: "0 auto",
    display: "flex", alignItems: "center", justifyContent: "space-between",
    height: 60,
  },
  logo: {
    fontFamily: "'DM Serif Display', serif",
    fontSize: 22, color: "#e8e8f4", letterSpacing: "-0.5px",
    display: "flex", alignItems: "center", gap: 10,
  },
  logoIcon: {
    width: 28, height: 28, borderRadius: 8,
    background: "linear-gradient(135deg, #6c8fff 0%, #a78bfa 100%)",
    display: "flex", alignItems: "center", justifyContent: "center",
    fontSize: 14,
  },
  links: { display: "flex", gap: 4, alignItems: "center" },
  link: {
    padding: "6px 14px", borderRadius: 8,
    fontSize: 14, fontWeight: 500, color: "#8888aa",
    transition: "all 0.15s", border: "1px solid transparent",
  },
  linkActive: { color: "#e8e8f4", background: "rgba(255,255,255,0.06)", borderColor: "rgba(255,255,255,0.1)" },
  cta: {
    padding: "7px 16px", borderRadius: 8, fontSize: 14, fontWeight: 500,
    background: "linear-gradient(135deg, #6c8fff, #a78bfa)",
    color: "#fff", border: "none", transition: "opacity 0.15s",
  },
};

export default function Navbar() {
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", fn);
    return () => window.removeEventListener("scroll", fn);
  }, []);

  const navLinks = [
    { to: "/",       label: "Home"   },
    { to: "/models", label: "Models" },
    { to: "/about",  label: "About"  },
  ];

  return (
    <nav style={{ ...styles.nav, boxShadow: scrolled ? "0 4px 40px rgba(0,0,0,0.4)" : "none" }}>
      <div style={styles.inner}>
        <Link to="/" style={styles.logo}>
          <div style={styles.logoIcon}>🧠</div>
          Shubham predictions
        </Link>

        <div style={styles.links}>
          {navLinks.map(({ to, label }) => (
            <Link
              key={to} to={to}
              style={{ ...styles.link, ...(pathname === to ? styles.linkActive : {}) }}
            >
              {label}
            </Link>
          ))}
          <Link to="/analyze">
            <button style={styles.cta}>Analyze MRI →</button>
          </Link>
        </div>
      </div>
    </nav>
  );
}
