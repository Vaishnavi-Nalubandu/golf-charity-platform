import {
  ArrowLeft,
  ArrowRight,
  CheckCircle,
  Heart,
  Trophy,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "../components/Router";
import { useApp } from "../context/AppContext";

type Plan = "monthly" | "yearly";

export default function SignupPage() {
  const { charities, login } = useApp();
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [plan, setPlan] = useState<Plan>("monthly");
  const [selectedCharity, setSelectedCharity] = useState("");
  const [contribPct, setContribPct] = useState(10);
  const [loading, setLoading] = useState(false);
  // Step 1 — account details
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubscribe = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1200));
    // Demo: log in as the subscriber demo account
    login("subscriber@demo.com", "demo123");
    navigate("/dashboard");
  };

  return (
    <div
      className="min-h-screen flex items-center justify-center px-4 py-12"
      style={{ background: "var(--bg-outer)" }}
    >
      <div className="w-full max-w-lg">
        {/* Progress indicator */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-colors"
                style={{
                  background: step >= s ? "var(--gold)" : "transparent",
                  color: step >= s ? "#0E2A20" : "var(--text-secondary)",
                  border: step >= s ? "none" : "1px solid var(--border-color)",
                }}
              >
                {s}
              </div>
              {s < 3 && (
                <div
                  className="w-8 h-px"
                  style={{
                    background:
                      step > s ? "var(--gold)" : "var(--border-color)",
                  }}
                />
              )}
            </div>
          ))}
        </div>

        <div
          className="rounded-2xl p-8"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-color)",
            boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
          }}
        >
          {/* Step 1: Account Details */}
          {step === 1 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "var(--gold)" }}
                >
                  <Trophy size={18} style={{ color: "#0E2A20" }} />
                </div>
                <div>
                  <h2
                    className="text-xl font-black"
                    style={{
                      fontFamily: "Playfair Display, serif",
                      color: "var(--text-primary)",
                    }}
                  >
                    Account Details
                  </h2>
                  <p
                    className="text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Step 1 of 3
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div>
                  <label
                    htmlFor="signup-name"
                    className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Full Name
                  </label>
                  <input
                    id="signup-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your full name"
                    data-ocid="signup.input"
                    className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none"
                    style={{
                      background: "rgba(0,0,0,0.3)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="signup-email"
                    className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Email Address
                  </label>
                  <input
                    id="signup-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="your@email.com"
                    data-ocid="signup.input"
                    className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none"
                    style={{
                      background: "rgba(0,0,0,0.3)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="signup-password"
                    className="block text-xs font-semibold uppercase tracking-wider mb-1.5"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Password
                  </label>
                  <input
                    id="signup-password"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    data-ocid="signup.input"
                    className="w-full px-4 py-3 rounded-xl text-sm focus:outline-none"
                    style={{
                      background: "rgba(0,0,0,0.3)",
                      border: "1px solid var(--border-color)",
                      color: "var(--text-primary)",
                    }}
                  />
                </div>
              </div>

              <button
                type="button"
                onClick={() => setStep(2)}
                data-ocid="signup.primary_button"
                className="btn-gold w-full py-3 text-sm flex items-center justify-center gap-2"
              >
                Next: Choose Plan <ArrowRight size={16} />
              </button>
            </div>
          )}

          {/* Step 2: Plan + Charity */}
          {step === 2 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "var(--gold)" }}
                >
                  <Heart size={18} style={{ color: "#0E2A20" }} />
                </div>
                <div>
                  <h2
                    className="text-xl font-black"
                    style={{
                      fontFamily: "Playfair Display, serif",
                      color: "var(--text-primary)",
                    }}
                  >
                    Your Plan
                  </h2>
                  <p
                    className="text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Step 2 of 3
                  </p>
                </div>
              </div>

              <div className="space-y-3 mb-6">
                {[
                  {
                    value: "monthly" as Plan,
                    label: "Monthly",
                    price: "£15/month",
                    desc: "Flexible, cancel anytime",
                  },
                  {
                    value: "yearly" as Plan,
                    label: "Yearly",
                    price: "£120/year",
                    desc: "Save 33% — Best value!",
                  },
                ].map((p) => (
                  <button
                    type="button"
                    key={p.value}
                    onClick={() => setPlan(p.value)}
                    data-ocid="signup.radio"
                    className="w-full flex items-center justify-between p-4 rounded-xl text-left transition-all"
                    style={{
                      background:
                        plan === p.value
                          ? "rgba(200,163,106,0.1)"
                          : "rgba(255,255,255,0.03)",
                      border:
                        plan === p.value
                          ? "1px solid var(--gold)"
                          : "1px solid var(--border-color)",
                    }}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className="w-4 h-4 rounded-full border-2 flex items-center justify-center"
                        style={{
                          borderColor:
                            plan === p.value
                              ? "var(--gold)"
                              : "var(--text-secondary)",
                        }}
                      >
                        {plan === p.value && (
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ background: "var(--gold)" }}
                          />
                        )}
                      </div>
                      <div>
                        <p
                          className="font-bold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {p.label}
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {p.desc}
                        </p>
                      </div>
                    </div>
                    <span
                      className="text-lg font-black"
                      style={{ color: "var(--gold)" }}
                    >
                      {p.price}
                    </span>
                  </button>
                ))}
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  data-ocid="signup.cancel_button"
                  className="btn-outline-light flex-shrink-0 py-3 px-4 text-sm"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => setStep(3)}
                  data-ocid="signup.primary_button"
                  className="btn-gold flex-1 py-3 text-sm flex items-center justify-center gap-2"
                >
                  Next: Choose Charity <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Charity + Confirm */}
          {step === 3 && (
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center"
                  style={{ background: "var(--gold)" }}
                >
                  <CheckCircle size={18} style={{ color: "#0E2A20" }} />
                </div>
                <div>
                  <h2
                    className="text-xl font-black"
                    style={{
                      fontFamily: "Playfair Display, serif",
                      color: "var(--text-primary)",
                    }}
                  >
                    Choose Cause &amp; Confirm
                  </h2>
                  <p
                    className="text-xs"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    Step 3 of 3
                  </p>
                </div>
              </div>

              <div className="space-y-2 mb-5 max-h-48 overflow-y-auto scrollbar-thin">
                {charities
                  .filter((c) => c.active)
                  .map((charity) => (
                    <button
                      type="button"
                      key={charity.id}
                      onClick={() => setSelectedCharity(charity.id)}
                      data-ocid="signup.radio"
                      className="w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all"
                      style={{
                        background:
                          selectedCharity === charity.id
                            ? "rgba(200,163,106,0.1)"
                            : "rgba(255,255,255,0.03)",
                        border:
                          selectedCharity === charity.id
                            ? "1px solid var(--gold)"
                            : "1px solid var(--border-color)",
                      }}
                    >
                      <div
                        className="w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center"
                        style={{
                          borderColor:
                            selectedCharity === charity.id
                              ? "var(--gold)"
                              : "var(--text-secondary)",
                        }}
                      >
                        {selectedCharity === charity.id && (
                          <div
                            className="w-2 h-2 rounded-full"
                            style={{ background: "var(--gold)" }}
                          />
                        )}
                      </div>
                      <div>
                        <p
                          className="text-sm font-bold"
                          style={{ color: "var(--text-primary)" }}
                        >
                          {charity.name}
                        </p>
                        <p
                          className="text-xs"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          {charity.category}
                        </p>
                      </div>
                      {charity.featured && (
                        <span
                          className="ml-auto text-xs"
                          style={{ color: "var(--gold)" }}
                        >
                          ★
                        </span>
                      )}
                    </button>
                  ))}
              </div>

              <div className="mb-5">
                <label
                  htmlFor="signup-contrib"
                  className="text-xs font-bold uppercase tracking-wider mb-2 block"
                  style={{ color: "var(--text-secondary)" }}
                >
                  Donation: {contribPct}% of subscription
                </label>
                <input
                  id="signup-contrib"
                  type="range"
                  min={10}
                  max={50}
                  value={contribPct}
                  onChange={(e) => setContribPct(+e.target.value)}
                  data-ocid="signup.input"
                  className="w-full"
                  style={{ accentColor: "var(--gold)" }}
                />
                <div
                  className="flex justify-between text-xs mt-1"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span>10% (min)</span>
                  <span>50%</span>
                </div>
              </div>

              <div
                className="rounded-xl p-3 mb-5 text-xs"
                style={{
                  background: "rgba(200,163,106,0.1)",
                  border: "1px solid rgba(200,163,106,0.2)",
                  color: "var(--gold)",
                }}
              >
                Demo mode: clicking Subscribe simulates a successful payment and
                signs you in.
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => setStep(2)}
                  data-ocid="signup.cancel_button"
                  className="btn-outline-light flex-shrink-0 py-3 px-4 text-sm"
                >
                  <ArrowLeft size={14} />
                </button>
                <button
                  type="button"
                  onClick={handleSubscribe}
                  disabled={loading || !selectedCharity}
                  data-ocid="signup.submit_button"
                  className="btn-gold flex-1 py-3 text-sm disabled:opacity-50"
                >
                  {loading ? "Processing..." : "Subscribe with Stripe"}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
