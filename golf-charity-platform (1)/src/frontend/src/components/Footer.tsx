import { Heart } from "lucide-react";
import { Link } from "./Router";

export default function Footer() {
  const year = new Date().getFullYear();
  const hostname =
    typeof window !== "undefined" ? window.location.hostname : "";

  return (
    <footer
      className="border-t pt-14 pb-8"
      style={{ background: "#040E0A", borderColor: "var(--border-color)" }}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-12">
          {/* Brand */}
          <div>
            <div className="mb-4">
              <p
                className="text-sm font-black tracking-[0.2em] uppercase leading-tight"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "var(--gold)",
                }}
              >
                Tee Off &amp; Give
              </p>
            </div>
            <p
              className="text-xs leading-relaxed max-w-xs"
              style={{ color: "var(--text-secondary)" }}
            >
              Golf that gives back. Subscribe, compete, and make a difference
              with every swing. Every subscription includes a direct charity
              contribution.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4
              className="text-xs font-bold tracking-[0.18em] uppercase mb-5"
              style={{ color: "var(--gold)" }}
            >
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {(
                [
                  ["/", "Home"],
                  ["/charities", "Causes"],
                  ["/how-it-works", "How It Works"],
                  ["/signup", "Join Now"],
                  ["/login", "Member Login"],
                ] as [string, string][]
              ).map(([to, label]) => (
                <li key={to}>
                  <Link
                    to={to}
                    data-ocid="footer.link"
                    className="text-xs transition-colors hover:text-gold"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4
              className="text-xs font-bold tracking-[0.18em] uppercase mb-5"
              style={{ color: "var(--gold)" }}
            >
              Social Media
            </h4>
            <div className="flex flex-col gap-2.5">
              {[
                ["https://x.com", "Twitter / X"],
                ["https://instagram.com", "Instagram"],
                ["https://facebook.com", "Facebook"],
                ["https://linkedin.com", "LinkedIn"],
              ].map(([href, label]) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-ocid="footer.link"
                  className="text-xs transition-colors hover:text-gold"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {label}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div
          className="border-t pt-6 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: "var(--border-color)" }}
        >
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            &copy; {year}. Built with{" "}
            <Heart
              size={10}
              className="inline"
              style={{ color: "var(--gold)" }}
            />{" "}
            using{" "}
            <a
              href={`https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(hostname)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gold transition-colors"
              style={{ color: "var(--gold)" }}
            >
              caffeine.ai
            </a>
          </p>
          <p className="text-xs" style={{ color: "var(--text-secondary)" }}>
            Registered Charity Platform &middot; Responsible Gaming &middot; 18+
          </p>
        </div>
      </div>
    </footer>
  );
}
