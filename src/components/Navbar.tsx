"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const links = [
  { href: "/about", label: "About" },
  { href: "/skills", label: "Skills" },
  { href: "/projects", label: "Projects" },
  { href: "/experience", label: "Experience" },
  { href: "/services", label: "Services" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isDark, setIsDark] = useState(() => {
    if (typeof window === "undefined") return true;
    return localStorage.getItem("fr-theme") !== "light";
  });
  const [mnavOpen, setMnavOpen] = useState(false);

  useEffect(() => {
    document.body.classList.toggle("light", !isDark);
  }, [isDark]);

  const toggleTheme = () => {
    const next = !isDark;
    setIsDark(next);
    localStorage.setItem("fr-theme", next ? "dark" : "light");
    document.body.classList.toggle("light", !next);
    // update button labels
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => {
      b.innerHTML = next
        ? '<i class="fa-solid fa-moon"></i> Dark'
        : '<i class="fa-solid fa-sun"></i> Light';
    });
  };

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname?.startsWith(href + "/");
  };

  return (
    <nav>
      <div className="ni">
        <Link className="logo-wrap" href="/">
          <div className="logo-icon">FR</div>
          <div className="logo-text">
            <span className="logo-name">Fakhar Razzaq</span>
            <span className="logo-sub">FULL STACK ENGINEER</span>
          </div>
        </Link>
        <ul className="nl">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className={isActive(l.href) ? "active" : ""}>
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button
            className="tbtn"
            data-theme-toggle
            onClick={toggleTheme}
            dangerouslySetInnerHTML={{
              __html: isDark
                ? '<i class="fa-solid fa-moon"></i> Dark'
                : '<i class="fa-solid fa-sun"></i> Light',
            }}
          />
          <button
            className={`mnav-toggle ${mnavOpen ? "open" : ""}`}
            aria-label="Toggle navigation menu"
            aria-expanded={mnavOpen}
            onClick={() => setMnavOpen((o) => !o)}
            dangerouslySetInnerHTML={{
              __html: mnavOpen
                ? '<i class="fa-solid fa-xmark"></i>'
                : '<i class="fa-solid fa-bars"></i>',
            }}
          />
        </div>
      </div>
      <div className={`mnav ${mnavOpen ? "open" : ""}`}>
        {links.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className={isActive(l.href) ? "active" : ""}
            onClick={() => setMnavOpen(false)}
          >
            {l.label}
          </Link>
        ))}
      </div>
    </nav>
  );
}
