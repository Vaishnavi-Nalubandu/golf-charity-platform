import { Menu, User, X } from "lucide-react";
import { useState } from "react";
import { useApp } from "../context/AppContext";
import { Link, useLocation } from "./Router";

export default function Navbar() {
  const { currentUser, logout } = useApp();
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { to: "/how-it-works", label: "How It Works" },
    { to: "/#performance", label: "Performance" },
    { to: "/#draws", label: "Draws" },
    { to: "/charities", label: "Causes" },
  ];

  const isActive = (to: string) =>
    to.startsWith("/#") ? false : location.split("?")[0] === to;

  return (
    <header
      className="sticky top-0 z-50 w-full"
      style={{
        background: "rgba(14,51,38,0.97)",
        backdropFilter: "blur(16px)",
        borderBottom: "1px solid var(--border-color)",
      }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between h-16">
        {/* Brand */}
        <Link
          to="/"
          className="flex flex-col leading-none group"
          data-ocid="nav.link"
        >
          <span
            className="text-xs font-black tracking-[0.2em] uppercase"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "var(--gold)",
            }}
          >
            Tee Off
          </span>
          <span
            className="text-xs font-black tracking-[0.2em] uppercase"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "var(--gold)",
            }}
          >
            &amp; Give
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-ocid="nav.link"
              className={`text-[13px] font-medium tracking-wider transition-colors hover:text-gold ${
                isActive(link.to) ? "text-gold" : ""
              }`}
              style={{
                color: isActive(link.to)
                  ? "var(--gold)"
                  : "var(--text-primary)",
              }}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          {currentUser ? (
            <>
              {currentUser.role === "admin" && (
                <Link
                  to="/admin"
                  data-ocid="nav.link"
                  className="text-xs font-bold tracking-wider uppercase transition-colors"
                  style={{ color: "var(--gold)" }}
                >
                  Admin
                </Link>
              )}
              <Link
                to="/dashboard"
                data-ocid="nav.link"
                className="text-xs font-medium tracking-wider uppercase transition-colors hover:text-gold"
                style={{ color: "var(--text-secondary)" }}
              >
                Dashboard
              </Link>
              <button
                type="button"
                onClick={logout}
                data-ocid="nav.button"
                className="btn-outline-light text-xs px-4 py-2"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link
                to="/login"
                data-ocid="nav.link"
                className="flex items-center gap-1.5 text-xs font-medium tracking-wider transition-colors hover:text-gold"
                style={{ color: "var(--text-secondary)" }}
              >
                <User size={14} />
              </Link>
              <Link
                to="/signup"
                data-ocid="nav.primary_button"
                className="btn-gold text-xs px-5 py-2.5"
              >
                Join Now
              </Link>
            </>
          )}
        </div>

        {/* Mobile toggle */}
        <button
          type="button"
          className="md:hidden transition-colors hover:text-gold"
          style={{ color: "var(--text-secondary)" }}
          onClick={() => setMobileOpen(!mobileOpen)}
          data-ocid="nav.button"
        >
          {mobileOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div
          className="md:hidden px-4 py-4 space-y-3 border-t"
          style={{
            background: "var(--bg-shell)",
            borderColor: "var(--border-color)",
          }}
        >
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              data-ocid="nav.link"
              className="block text-sm font-medium py-1 transition-colors hover:text-gold"
              style={{ color: "var(--text-primary)" }}
              onClick={() => setMobileOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <div
            className="pt-3 border-t flex gap-3"
            style={{ borderColor: "var(--border-color)" }}
          >
            {currentUser ? (
              <>
                <Link
                  to="/dashboard"
                  data-ocid="nav.link"
                  className="btn-outline-light text-xs px-4 py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  Dashboard
                </Link>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  data-ocid="nav.button"
                  className="btn-outline-light text-xs px-4 py-2"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link
                  to="/login"
                  data-ocid="nav.link"
                  className="btn-outline-light text-xs px-4 py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  Login
                </Link>
                <Link
                  to="/signup"
                  data-ocid="nav.primary_button"
                  className="btn-gold text-xs px-5 py-2"
                  onClick={() => setMobileOpen(false)}
                >
                  Join Now
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
