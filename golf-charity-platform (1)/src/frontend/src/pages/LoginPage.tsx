import { Eye, EyeOff, LogIn, Trophy } from "lucide-react";
import { useState } from "react";
import { Link, useNavigate } from "../components/Router";
import { useApp } from "../context/AppContext";

export default function LoginPage() {
  const { login } = useApp();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPw, setShowPw] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    await new Promise((r) => setTimeout(r, 600));
    const ok = login(email.trim().toLowerCase(), password);
    setLoading(false);
    if (!ok) {
      setError("Invalid email or password. Check the demo credentials below.");
      return;
    }
    const isAdmin = email.toLowerCase().includes("admin");
    navigate(isAdmin ? "/admin" : "/dashboard");
  };

  const fillDemo = (type: "subscriber" | "admin") => {
    if (type === "subscriber") {
      setEmail("subscriber@demo.com");
      setPassword("demo123");
    } else {
      setEmail("admin@demo.com");
      setPassword("admin123");
    }
    setError("");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ background: "var(--bg-outer)" }}
    >
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center mx-auto mb-5"
            style={{ background: "var(--gold)" }}
          >
            <Trophy size={24} style={{ color: "#0E2A20" }} />
          </div>
          <p
            className="text-xs font-bold tracking-[0.2em] uppercase mb-2"
            style={{ color: "var(--gold)" }}
          >
            Member Login
          </p>
          <h1
            className="text-3xl font-black mb-2"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "var(--text-primary)",
            }}
          >
            Welcome Back
          </h1>
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Sign in to your Tee Off &amp; Give account
          </p>
        </div>

        <div
          className="rounded-2xl p-8"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
          }}
        >
          {/* Demo credentials */}
          <div
            className="rounded-xl p-4 mb-6 text-xs"
            style={{
              background: "rgba(200,163,106,0.1)",
              border: "1px solid rgba(200,163,106,0.25)",
            }}
          >
            <p className="font-bold mb-2" style={{ color: "var(--gold)" }}>
              Demo Credentials
            </p>
            <div className="flex gap-2 flex-wrap">
              <button
                type="button"
                onClick={() => fillDemo("subscriber")}
                data-ocid="login.secondary_button"
                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                style={{
                  background: "rgba(200,163,106,0.15)",
                  color: "var(--gold)",
                  border: "1px solid rgba(200,163,106,0.3)",
                }}
              >
                Use Subscriber Account
              </button>
              <button
                type="button"
                onClick={() => fillDemo("admin")}
                data-ocid="login.secondary_button"
                className="px-3 py-1.5 rounded-lg text-xs font-medium transition-colors"
                style={{
                  background: "rgba(200,163,106,0.15)",
                  color: "var(--gold)",
                  border: "1px solid rgba(200,163,106,0.3)",
                }}
              >
                Use Admin Account
              </button>
            </div>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-4"
            data-ocid="login.modal"
          >
            <div>
              <label
                className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                style={{ color: "var(--text-secondary)" }}
                htmlFor="login-email"
              >
                Email Address
              </label>
              <input
                id="login-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                data-ocid="login.input"
                className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none transition-colors"
                style={{
                  background: "rgba(0,0,0,0.3)",
                  border: "1px solid var(--border-color)",
                  color: "var(--text-primary)",
                }}
              />
            </div>

            <div>
              <label
                className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                style={{ color: "var(--text-secondary)" }}
                htmlFor="login-password"
              >
                Password
              </label>
              <div className="relative">
                <input
                  id="login-password"
                  type={showPw ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  data-ocid="login.input"
                  className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none pr-10 transition-colors"
                  style={{
                    background: "rgba(0,0,0,0.3)",
                    border: "1px solid var(--border-color)",
                    color: "var(--text-primary)",
                  }}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(!showPw)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 transition-colors"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {showPw ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>

            {error && (
              <p
                className="text-xs rounded-lg px-3 py-2"
                data-ocid="login.error_state"
                style={{
                  background: "rgba(220,38,38,0.1)",
                  border: "1px solid rgba(220,38,38,0.3)",
                  color: "#f87171",
                }}
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              data-ocid="login.submit_button"
              className="btn-gold w-full py-3 text-sm flex items-center justify-center gap-2 disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {loading ? (
                "Signing in..."
              ) : (
                <>
                  <LogIn size={16} /> Sign In
                </>
              )}
            </button>
          </form>

          <p
            className="text-center text-xs mt-5"
            style={{ color: "var(--text-secondary)" }}
          >
            Don&rsquo;t have an account?{" "}
            <Link
              to="/signup"
              className="font-semibold hover:underline"
              style={{ color: "var(--gold)" }}
            >
              Subscribe now
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
