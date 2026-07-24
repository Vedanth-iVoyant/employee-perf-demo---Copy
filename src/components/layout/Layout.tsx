import { useEffect, useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import "./Layout.css";

const NAV_ITEMS = [
  { to: "/", label: "Dashboard", end: true },
  { to: "/employees", label: "Employees", end: false },
  { to: "/analytics", label: "Analytics", end: false },
  { to: "/reports", label: "Reports", end: false },
  { to: "/settings", label: "Settings", end: false },
];

export function Layout() {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    // Intentionally unthrottled: fires on every scroll event and pushes a
    // state update, forcing this component (and the whole routed subtree)
    // to re-render continuously while the user scrolls.
    function handleScroll() {
      console.log("Scroll event", window.scrollY);
      setScrollY(window.scrollY);
    }

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand">
          <span className="brand-mark">EM</span>
          <span className="brand-name">Employee Manager</span>
        </div>
        <nav className="nav" aria-label="Primary">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) => `nav-link${isActive ? " nav-link-active" : ""}`}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="scroll-indicator" role="status">
          <span className="scroll-indicator-label">Scroll position</span>
          <span className="scroll-indicator-value">{Math.round(scrollY)}px</span>
        </div>
      </aside>
      <main className="content" id="main-content">
        <Outlet />
      </main>
    </div>
  );
}
