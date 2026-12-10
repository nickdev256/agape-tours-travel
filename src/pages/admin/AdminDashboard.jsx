import "./AdminDashboard.css";

import { useEffect, useState } from "react";
import {
  Link,
  NavLink,
  Outlet,
  useNavigate,
} from "react-router-dom";

import {
  FaBars,
  FaBoxOpen,
  FaCalendarCheck,
  FaEnvelope,
  FaHome,
  FaImages,
  FaMapMarkedAlt,
  FaSignOutAlt,
  FaStar,
  FaTimes,
  FaUserCircle,
  FaConciergeBell,
} from "react-icons/fa";

import { supabase } from "../../lib/supabase";

export const adminSections = [
  {
    title: "Tour Packages",
    path: "/admin/packages",
    description:
      "Create and manage packages shown on the website and homepage.",
    icon: FaBoxOpen,
    ready: true,
  },
  {
    title: "Destinations",
    path: "/admin/destinations",
    description: "Manage the destinations visitors can explore.",
    icon: FaMapMarkedAlt,
    ready: false,
  },
  {
    title: "Services",
    path: "/admin/services",
    description: "Manage the services shown on the website.",
    icon: FaConciergeBell,
    ready: false,
  },
  {
    title: "Bookings",
    path: "/admin/bookings",
    description: "Review booking requests submitted by visitors.",
    icon: FaCalendarCheck,
    ready: false,
  },
  {
    title: "Gallery",
    path: "/admin/gallery",
    description: "Manage the photos displayed on the website.",
    icon: FaImages,
    ready: false,
  },
  {
    title: "Testimonials",
    path: "/admin/testimonials",
    description: "Manage traveler reviews and stories.",
    icon: FaStar,
    ready: false,
  },
  {
    title: "Messages",
    path: "/admin/messages",
    description: "Review contact messages and newsletter signups.",
    icon: FaEnvelope,
    ready: false,
  },
];

export function AdminOverview() {
  return (
    <div className="cms-dashboard-main">
      <section className="cms-dashboard-welcome">
        <span className="cms-dashboard-eyebrow">
          CONTENT MANAGEMENT SYSTEM
        </span>

        <h1>Welcome to your CMS</h1>

        <p>
          Manage what visitors see across the Agape Tours &amp; Travels
          website.
        </p>
      </section>

      <section
        className="cms-dashboard-content"
        aria-labelledby="cms-sections-title"
      >
        <div className="cms-dashboard-section-heading">
          <div>
            <span className="cms-dashboard-eyebrow">
              YOUR WORKSPACE
            </span>
            <h2 id="cms-sections-title">Content sections</h2>
          </div>

          <p>Choose a section to open its page.</p>
        </div>

        <div className="cms-dashboard-grid">
          {adminSections.map((section) => {
            const Icon = section.icon;

            return (
              <article
                className="cms-dashboard-card"
                key={section.path}
              >
                <span
                  className="cms-dashboard-card-icon"
                  aria-hidden="true"
                >
                  <Icon />
                </span>

                <h3>{section.title}</h3>
                <p>{section.description}</p>

                <Link
                  to={section.path}
                  className="cms-dashboard-card-status"
                >
                  {section.ready ? "Open editor →" : "Open section →"}
                </Link>
              </article>
            );
          })}
        </div>
      </section>

      <footer className="cms-dashboard-footer">
        © {new Date().getFullYear()} Agape Tours &amp; Travels
      </footer>
    </div>
  );
}

export function AdminSectionPage({ title, description }) {
  return (
    <main className="cms-section-page">
      <Link to="/admin">← Back to dashboard</Link>
      <h1>{title}</h1>
      <p>{description}</p>

      <div className="cms-section-notice">
        The {title.toLowerCase()} editor is being built. This page is
        connected to the CMS navigation; editing features will be added
        when we build this section.
      </div>
    </main>
  );
}

export default function AdminDashboard() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const [signingOut, setSigningOut] = useState(false);
  const [signOutError, setSignOutError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadAccount() {
      const { data } = await supabase.auth.getUser();

      if (active) {
        setEmail(data.user?.email || "");
      }
    }

    loadAccount();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function closeOnEscape(event) {
      if (event.key === "Escape") setMenuOpen(false);
    }

    window.addEventListener("keydown", closeOnEscape);

    return () => {
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [menuOpen]);

  async function handleSignOut() {
    setSignOutError("");
    setSigningOut(true);

    try {
      const { error } = await supabase.auth.signOut();

      if (error) throw error;

      navigate("/admin/login", { replace: true });
    } catch (error) {
      console.error("Sign out error:", error);
      setSignOutError("Unable to sign out. Please try again.");
      setSigningOut(false);
    }
  }

  return (
    <div className="cms-dashboard">
      {menuOpen && (
        <button
          type="button"
          className="cms-dashboard-backdrop"
          aria-label="Close sidebar"
          onClick={() => setMenuOpen(false)}
        />
      )}

      <aside
        id="cms-sidebar"
        className={`cms-dashboard-sidebar ${
          menuOpen ? "is-open" : ""
        }`}
        aria-label="CMS navigation"
      >
        <div className="cms-sidebar-brand-row">
          <Link
            to="/admin"
            className="cms-sidebar-brand"
            onClick={() => setMenuOpen(false)}
          >
            <span className="cms-sidebar-brand-mark">A</span>

            <span>
              <strong>AGAPE</strong>
              <small>TOURS &amp; TRAVELS</small>
            </span>
          </Link>

          <button
            type="button"
            className="cms-sidebar-close"
            aria-label="Close menu"
            onClick={() => setMenuOpen(false)}
          >
            <FaTimes />
          </button>
        </div>

        <div className="cms-sidebar-content">
          <span className="cms-sidebar-label">WORKSPACE</span>

          <nav className="cms-sidebar-nav" aria-label="CMS sections">
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                `cms-sidebar-link ${isActive ? "is-active" : ""}`
              }
              onClick={() => setMenuOpen(false)}
            >
              <FaHome aria-hidden="true" />
              <span>Dashboard</span>
            </NavLink>

            {adminSections.map((section) => {
              const Icon = section.icon;

              return (
                <NavLink
                  key={section.path}
                  to={section.path}
                  className={({ isActive }) =>
                    `cms-sidebar-link ${
                      isActive ? "is-active" : ""
                    }`
                  }
                  onClick={() => setMenuOpen(false)}
                >
                  <Icon aria-hidden="true" />
                  <span>{section.title}</span>
                </NavLink>
              );
            })}
          </nav>

          <span className="cms-sidebar-label cms-sidebar-label-second">
            WEBSITE
          </span>

          <Link
            to="/"
            className="cms-sidebar-link"
            onClick={() => setMenuOpen(false)}
          >
            <FaHome aria-hidden="true" />
            <span>View website</span>
          </Link>
        </div>

        <div className="cms-sidebar-bottom">
          <div className="cms-sidebar-account">
            <FaUserCircle aria-hidden="true" />

            <div>
              <span>Signed in as</span>
              <strong>{email || "CMS administrator"}</strong>
            </div>
          </div>

          <button
            type="button"
            className="cms-sidebar-signout"
            onClick={handleSignOut}
            disabled={signingOut}
          >
            <FaSignOutAlt aria-hidden="true" />
            {signingOut ? "Signing out..." : "Sign out"}
          </button>

          {signOutError && (
            <p className="cms-sidebar-error" role="alert">
              {signOutError}
            </p>
          )}
        </div>
      </aside>

      <div className="cms-dashboard-body">
        <header className="cms-dashboard-topbar">
          <div className="cms-dashboard-topbar-start">
            <button
              type="button"
              className="cms-dashboard-menu-toggle"
              aria-label="Open CMS menu"
              aria-controls="cms-sidebar"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <FaBars />
            </button>

            <span>Agape CMS</span>
          </div>

          <Link to="/" className="cms-dashboard-view-site">
            View website
          </Link>
        </header>

        <Outlet />
      </div>
    </div>
  );
}