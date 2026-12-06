"use client";
import Link from "next/link";
/* eslint-disable react-hooks/set-state-in-effect */
import { useEffect, useState } from "react";

export default function Footer() {
  const [year, setYear] = useState("");
  useEffect(() => {
    setYear(String(new Date().getFullYear()));
  }, []);
  return (
    <footer className="site-footer">
      <div className="wrap ft-grid">
        <div className="ft-brand">
          <Link className="logo-wrap" href="/">
            <div className="logo-icon">FR</div>
            <div className="logo-text">
              <span className="logo-name">Fakhar Razzaq</span>
              <span className="logo-sub">FULL STACK ENGINEER</span>
            </div>
          </Link>
          <p className="ft-tag">
            MERN Stack &amp; Laravel developer building clean, scalable web apps. Open to full-time roles and freelance
            work.
          </p>
          <div className="socs">
            <a className="soc soc-gh" href="https://github.com/Fakhar123871" target="_blank" rel="noreferrer" title="GitHub">
              <i className="fa-brands fa-github"></i>
            </a>
            <a className="soc soc-li" href="https://www.linkedin.com/in/fakhar-razzaq-a989753ba" target="_blank" rel="noreferrer" title="LinkedIn">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
            <a className="soc soc-em" href="mailto:fakharrazzaqahmad@gmail.com" title="Email">
              <i className="fa-solid fa-envelope"></i>
            </a>
          </div>
        </div>
        <div className="ft-col">
          <div className="ft-h">Quick Links</div>
          <Link href="/about" className="ft-link">
            About
          </Link>
          <Link href="/skills" className="ft-link">
            Skills
          </Link>
          <Link href="/projects" className="ft-link">
            Projects
          </Link>
          <Link href="/experience" className="ft-link">
            Experience
          </Link>
          <Link href="/services" className="ft-link">
            Services
          </Link>
          <Link href="/contact" className="ft-link">
            Contact
          </Link>
        </div>
        <div className="ft-col">
          <div className="ft-h">Get In Touch</div>
          <a className="ft-link" href="https://fakhardev.vercel.app" target="_blank" rel="noreferrer">
            <i className="fa-solid fa-globe"></i> fakhardev.vercel.app
          </a>
          <a className="ft-link" href="mailto:fakharrazzaqahmad@gmail.com">
            <i className="fa-solid fa-envelope"></i> fakharrazzaqahmad@gmail.com
          </a>
          <span className="ft-link">
            <i className="fa-solid fa-map-pin"></i> Lahore, Pakistan
          </span>
          <Link className="ft-link ft-cta" href="/contact">
            <i className="fa-solid fa-paper-plane"></i> Start a project
          </Link>
        </div>
      </div>
      <div className="ft-bottom">
        <p>
          © <span>{year}</span> <span className="fn">Fakhar Razzaq</span>. All rights reserved.
        </p>
        <p>Full Stack Engineer • BSCS 2022 – 2026 • Lahore, Pakistan</p>
      </div>
    </footer>
  );
}
