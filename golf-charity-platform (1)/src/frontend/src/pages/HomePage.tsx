import {
  ArrowRight,
  CheckCircle,
  Heart,
  Quote,
  Star,
  Target,
  TrendingUp,
  Trophy,
} from "lucide-react";
import { Link, useNavigate } from "../components/Router";
import { Progress } from "../components/ui/progress";
import { useApp } from "../context/AppContext";

const TESTIMONIALS = [
  {
    name: "James Thornton",
    role: "Monthly Member · 2 Years",
    quote:
      "I never thought a golf subscription could actually change lives. My charity has received over £800 through my membership alone. That's the real prize.",
    score: "Avg. 34 pts",
  },
  {
    name: "Sarah Mitchell",
    role: "Yearly Member · 3 Years",
    quote:
      "Won the 4-match tier in February. But honestly, knowing my monthly fee goes to veteran mental health support means more than the prize money.",
    score: "Avg. 22 pts",
  },
  {
    name: "Robert Chen",
    role: "Monthly Member · 1 Year",
    quote:
      "The draw system is brilliant. Your scores become your lottery numbers — it rewards playing well AND supports causes you care about.",
    score: "Avg. 39 pts",
  },
];

const DRAWS = [
  {
    month: "February 2026",
    status: "Completed",
    prizePool: 6000,
    jackpot: 2400,
    numbers: [12, 28, 7, 35, 19],
    winners: 3,
  },
  {
    month: "March 2026",
    status: "Completed",
    prizePool: 7000,
    jackpot: 2800,
    numbers: [5, 22, 31, 14, 40],
    winners: 4,
  },
  {
    month: "April 2026",
    status: "Open",
    prizePool: 7500,
    jackpot: 10700,
    numbers: [],
    winners: 0,
  },
];

export default function HomePage() {
  const navigate = useNavigate();
  const { charities } = useApp();
  const featuredCharity = charities.find((c) => c.featured) || charities[0];

  return (
    <div className="min-h-screen" style={{ background: "var(--bg-outer)" }}>
      {/* Demo Banner */}
      <div
        className="text-center py-2 text-xs font-medium tracking-wider"
        style={{
          background: "rgba(200,163,106,0.12)",
          borderBottom: "1px solid rgba(200,163,106,0.25)",
          color: "var(--gold)",
        }}
      >
        DEMO — Subscriber: <strong>subscriber@demo.com / demo123</strong>{" "}
        &nbsp;·&nbsp; Admin: <strong>admin@demo.com / admin123</strong>
      </div>

      {/* ── HERO ─────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden"
        style={{ minHeight: "88vh" }}
      >
        {/* Golf course photo */}
        <img
          src="/assets/generated/golf-hero.dim_1400x700.jpg"
          alt="Golf course at golden hour"
          className="absolute inset-0 w-full h-full object-cover"
          style={{ objectPosition: "center 40%" }}
        />
        {/* Dark gradient overlay */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(105deg, rgba(6,33,24,0.88) 0%, rgba(6,33,24,0.70) 50%, rgba(6,33,24,0.45) 100%)",
          }}
        />

        <div
          className="relative max-w-7xl mx-auto px-4 sm:px-6 flex flex-col justify-center"
          style={{
            minHeight: "88vh",
            paddingTop: "6rem",
            paddingBottom: "6rem",
          }}
        >
          <div className="max-w-2xl">
            <div
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase mb-8"
              style={{
                background: "rgba(200,163,106,0.15)",
                border: "1px solid rgba(200,163,106,0.35)",
                color: "var(--gold)",
              }}
            >
              <Heart size={11} /> Golf That Gives Back
            </div>

            <h1
              className="font-black leading-none mb-6"
              style={{
                fontFamily: "Playfair Display, serif",
                fontSize: "clamp(3rem, 7vw, 5.5rem)",
                lineHeight: 1.05,
                color: "var(--gold-hero)",
              }}
            >
              Play. <span style={{ color: "var(--text-primary)" }}>Track.</span>{" "}
              <span style={{ color: "var(--text-primary)" }}>Impact.</span>
            </h1>

            <p
              className="text-base leading-relaxed mb-10 max-w-lg"
              style={{ color: "var(--text-secondary)" }}
            >
              The world&rsquo;s first charity-first golf subscription. Log your
              Stableford scores, enter monthly prize draws, and direct real
              money to the causes you believe in.
            </p>

            <div className="flex flex-wrap gap-4">
              <button
                type="button"
                onClick={() => navigate("/signup")}
                data-ocid="hero.primary_button"
                className="btn-gold px-8 py-3.5 text-sm flex items-center gap-2"
              >
                Start Your Impact <ArrowRight size={16} />
              </button>
              <button
                type="button"
                onClick={() => navigate("/how-it-works")}
                data-ocid="hero.secondary_button"
                className="btn-outline-light px-8 py-3.5 text-sm"
              >
                How It Works
              </button>
            </div>
          </div>
        </div>

        {/* Bottom stats strip */}
        <div
          className="absolute bottom-0 left-0 right-0 py-4 border-t"
          style={{
            background: "rgba(6,33,24,0.75)",
            backdropFilter: "blur(10px)",
            borderColor: "rgba(27,74,57,0.6)",
          }}
        >
          <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-center gap-8">
            {[
              ["£1.2M+", "Raised for Charity"],
              ["5,200+", "Members Worldwide"],
              ["15", "Charities Supported"],
              ["48", "Prize Winners"],
            ].map(([num, label]) => (
              <div key={label} className="flex items-center gap-2">
                <span
                  className="text-sm font-bold"
                  style={{ color: "var(--gold)" }}
                >
                  {num}
                </span>
                <span
                  className="text-xs"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── OUR MISSION ──────────────────────────────────── */}
      <section
        id="performance"
        className="py-20 px-4"
        style={{ background: "var(--bg-shell)" }}
        data-ocid="mission.section"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
              style={{ color: "var(--gold)" }}
            >
              Why We Exist
            </p>
            <h2
              className="text-4xl font-black"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "var(--text-primary)",
              }}
            >
              Our Mission
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: TrendingUp,
                title: "Track Performance",
                desc: "Log your last 5 Stableford scores (1–45 pts). Your scores become your draw entries — better golf means better odds. Most recent scores always prioritised.",
                accent: "Performance",
              },
              {
                icon: Trophy,
                title: "Win Prizes",
                desc: "Monthly prize draws match your scores to winning numbers. Match 3, 4, or all 5 to win escalating prize tiers. Jackpot rolls over if unclaimed!",
                accent: "Draws",
              },
              {
                icon: Heart,
                title: "Give Back",
                desc: "A minimum 10% of every subscription goes directly to your chosen charity. Increase your contribution anytime. Every swing creates real-world impact.",
                accent: "Causes",
              },
            ].map(({ icon: Icon, title, desc, accent }, i) => (
              <div
                key={title}
                data-ocid={`mission.card.${i + 1}`}
                className="rounded-2xl p-7 hover:scale-[1.02] transition-transform duration-300"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ background: "rgba(200,163,106,0.15)" }}
                >
                  <Icon size={22} style={{ color: "var(--gold)" }} />
                </div>
                <span
                  className="text-xs font-bold tracking-widest uppercase mb-2 block"
                  style={{ color: "var(--gold)" }}
                >
                  {accent}
                </span>
                <h3
                  className="text-xl font-bold mb-3"
                  style={{
                    fontFamily: "Playfair Display, serif",
                    color: "var(--text-primary)",
                  }}
                >
                  {title}
                </h3>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED CAUSE ───────────────────────────────── */}
      {featuredCharity && (
        <section
          id="causes"
          className="py-20 px-4"
          style={{ background: "var(--bg-outer)" }}
          data-ocid="cause.section"
        >
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-12">
              <p
                className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
                style={{ color: "var(--gold)" }}
              >
                Community Impact
              </p>
              <h2
                className="text-4xl font-black"
                style={{
                  fontFamily: "Playfair Display, serif",
                  color: "var(--text-primary)",
                }}
              >
                This Month&rsquo;s Featured Cause
              </h2>
            </div>

            <div
              className="rounded-2xl overflow-hidden"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                boxShadow: "0 8px 40px rgba(0,0,0,0.5)",
              }}
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                {/* Left: cause photo */}
                <div
                  className="relative overflow-hidden"
                  style={{ minHeight: 280 }}
                >
                  <img
                    src="/assets/generated/charity-children.dim_600x400.jpg"
                    alt={featuredCharity.name}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        "linear-gradient(to right, transparent 60%, var(--bg-card) 100%)",
                    }}
                  />
                </div>

                {/* Right: cause info */}
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <div className="flex items-center gap-2 mb-4">
                    <span
                      className="px-2 py-0.5 rounded text-xs font-bold uppercase tracking-wider"
                      style={{
                        background: "rgba(200,163,106,0.2)",
                        color: "var(--gold)",
                      }}
                    >
                      ★ Featured
                    </span>
                    <span
                      className="px-2 py-0.5 rounded text-xs font-medium uppercase tracking-wider"
                      style={{
                        background: "rgba(255,255,255,0.06)",
                        color: "var(--text-secondary)",
                      }}
                    >
                      {featuredCharity.category}
                    </span>
                  </div>

                  <h3
                    className="text-3xl font-black mb-3"
                    style={{
                      fontFamily: "Playfair Display, serif",
                      color: "var(--text-primary)",
                    }}
                  >
                    {featuredCharity.name}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-6"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {featuredCharity.description}
                  </p>

                  {/* Progress indicator */}
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span
                        className="text-xs font-medium"
                        style={{ color: "var(--text-secondary)" }}
                      >
                        Monthly Goal Progress
                      </span>
                      <span
                        className="text-xs font-bold"
                        style={{ color: "var(--gold)" }}
                      >
                        68%
                      </span>
                    </div>
                    <Progress
                      value={68}
                      className="h-2"
                      style={{ background: "var(--border-color)" }}
                    />
                    <p
                      className="text-xs mt-2"
                      style={{ color: "var(--text-muted)" }}
                    >
                      £2,040 of £3,000 target reached this month
                    </p>
                  </div>

                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => navigate("/signup")}
                      data-ocid="cause.primary_button"
                      className="btn-gold text-xs px-6 py-2.5"
                    >
                      Donate
                    </button>
                    <Link
                      to="/charities"
                      data-ocid="cause.secondary_button"
                      className="btn-outline-light text-xs px-6 py-2.5"
                    >
                      View All Causes
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* ── MONTHLY DRAWS ────────────────────────────────── */}
      <section
        id="draws"
        className="py-20 px-4"
        style={{ background: "var(--bg-shell)" }}
        data-ocid="draws.section"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
              style={{ color: "var(--gold)" }}
            >
              Prize Draws
            </p>
            <h2
              className="text-4xl font-black"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "var(--text-primary)",
              }}
            >
              Monthly Draws
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {DRAWS.map((draw, i) => (
              <div
                key={draw.month}
                data-ocid={`draws.item.${i + 1}`}
                className="rounded-2xl p-6 relative overflow-hidden transition-transform hover:scale-[1.02] duration-300"
                style={{
                  background: "var(--bg-card)",
                  border:
                    draw.status === "Open"
                      ? "1px solid var(--gold)"
                      : "1px solid var(--border-color)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
                }}
              >
                {draw.status === "Open" && (
                  <div
                    className="absolute top-4 right-4 px-2 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider"
                    style={{ background: "var(--gold)", color: "#0E2A20" }}
                  >
                    Open
                  </div>
                )}

                <p
                  className="text-xs font-bold tracking-widest uppercase mb-1"
                  style={{ color: "var(--gold)" }}
                >
                  {draw.status === "Open" ? "Current Draw" : "Completed"}
                </p>
                <h3
                  className="text-lg font-black mb-1"
                  style={{
                    fontFamily: "Playfair Display, serif",
                    color: "var(--text-primary)",
                  }}
                >
                  {draw.month}
                </h3>
                <p
                  className="text-3xl font-black mb-4"
                  style={{ color: "var(--gold)" }}
                >
                  £{draw.jackpot.toLocaleString()}
                </p>

                {draw.numbers.length > 0 ? (
                  <div>
                    <p
                      className="text-xs mb-2"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Winning Numbers
                    </p>
                    <div className="flex gap-2 flex-wrap mb-4">
                      {draw.numbers.map((n) => (
                        <div key={n} className="number-ball">
                          {n}
                        </div>
                      ))}
                    </div>
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {draw.winners} winner{draw.winners !== 1 ? "s" : ""} ·
                      Prize pool £{draw.prizePool.toLocaleString()}
                    </p>
                  </div>
                ) : (
                  <div>
                    <p
                      className="text-xs mb-4"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      Draw runs end of April. Submit your 5 Stableford scores to
                      enter.
                    </p>
                    <button
                      type="button"
                      onClick={() => navigate("/signup")}
                      data-ocid="draws.primary_button"
                      className="btn-gold w-full py-2.5 text-xs"
                    >
                      Enter the Draw
                    </button>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────── */}
      <section
        className="py-20 px-4"
        style={{ background: "var(--bg-outer)" }}
        data-ocid="testimonials.section"
      >
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
              style={{ color: "var(--gold)" }}
            >
              Member Stories
            </p>
            <h2
              className="text-4xl font-black"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "var(--text-primary)",
              }}
            >
              What Members Say
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map(({ name, role, quote, score }, i) => (
              <div
                key={name}
                data-ocid={`testimonials.item.${i + 1}`}
                className="rounded-2xl p-7 flex flex-col gap-4"
                style={{
                  background: "var(--bg-card)",
                  border: "1px solid var(--border-color)",
                  boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
                }}
              >
                <Quote
                  size={24}
                  style={{ color: "var(--gold)", opacity: 0.6 }}
                />
                <p
                  className="text-sm leading-relaxed flex-1 italic"
                  style={{ color: "var(--text-primary)" }}
                >
                  &ldquo;{quote}&rdquo;
                </p>
                <div className="flex items-center justify-between">
                  <div>
                    <p
                      className="text-sm font-bold"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {name}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {role}
                    </p>
                  </div>
                  <div
                    className="px-2 py-0.5 rounded text-xs font-semibold"
                    style={{
                      background: "rgba(200,163,106,0.15)",
                      color: "var(--gold)",
                    }}
                  >
                    {score}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── PLANS ────────────────────────────────────────── */}
      <section
        id="pricing"
        className="py-20 px-4"
        style={{ background: "var(--bg-shell)" }}
        data-ocid="pricing.section"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <p
              className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
              style={{ color: "var(--gold)" }}
            >
              Simple Pricing
            </p>
            <h2
              className="text-4xl font-black"
              style={{
                fontFamily: "Playfair Display, serif",
                color: "var(--text-primary)",
              }}
            >
              Choose Your Plan
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {[
              {
                name: "Monthly",
                price: "£15",
                period: "/month",
                savings: null,
                features: [
                  "Monthly draw entry",
                  "5 score slots",
                  "Choose charity",
                  "10% to charity",
                  "Prize pool access",
                ],
                highlight: false,
              },
              {
                name: "Yearly",
                price: "£10",
                period: "/month",
                savings: "Save 33% · £120/year",
                features: [
                  "Everything in Monthly",
                  "Annual savings",
                  "Priority draw entries",
                  "15% to charity",
                  "Bonus draw slots",
                ],
                highlight: true,
              },
            ].map((plan) => (
              <div
                key={plan.name}
                data-ocid={"pricing.card"}
                className="rounded-2xl p-8 relative"
                style={{
                  background: "var(--bg-card)",
                  border: plan.highlight
                    ? "1px solid var(--gold)"
                    : "1px solid var(--border-color)",
                  boxShadow: plan.highlight
                    ? "0 4px 32px rgba(200,163,106,0.2)"
                    : "0 4px 24px rgba(0,0,0,0.4)",
                }}
              >
                {plan.highlight && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider"
                    style={{ background: "var(--gold)", color: "#0E2A20" }}
                  >
                    Best Value
                  </div>
                )}
                <p
                  className="text-xs font-bold tracking-[0.2em] uppercase mb-1"
                  style={{ color: "var(--gold)" }}
                >
                  {plan.name}
                </p>
                <div className="flex items-baseline gap-1 mb-1">
                  <span
                    className="text-4xl font-black"
                    style={{ color: "var(--gold)" }}
                  >
                    {plan.price}
                  </span>
                  <span
                    className="text-sm"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {plan.period}
                  </span>
                </div>
                {plan.savings && (
                  <p
                    className="text-xs font-semibold mb-5"
                    style={{ color: "var(--gold)" }}
                  >
                    {plan.savings}
                  </p>
                )}
                {!plan.savings && <div className="mb-5" />}
                <ul className="space-y-2.5 mb-8">
                  {plan.features.map((f) => (
                    <li
                      key={f}
                      className="flex items-center gap-2 text-sm"
                      style={{ color: "var(--text-primary)" }}
                    >
                      <CheckCircle
                        size={13}
                        style={{ color: "var(--gold)", flexShrink: 0 }}
                      />{" "}
                      {f}
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={() => navigate("/signup")}
                  data-ocid="pricing.primary_button"
                  className={
                    plan.highlight
                      ? "btn-gold w-full py-3 text-sm"
                      : "btn-outline-light w-full py-3 text-sm"
                  }
                >
                  Get Started
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────── */}
      <section
        className="py-24 px-4 text-center"
        style={{
          background:
            "linear-gradient(180deg, var(--bg-outer) 0%, #040E0A 100%)",
        }}
      >
        <p
          className="text-xs font-bold tracking-[0.2em] uppercase mb-4"
          style={{ color: "var(--gold)" }}
        >
          Your Game. Their Future.
        </p>
        <h2
          className="text-4xl lg:text-5xl font-black mb-5"
          style={{
            fontFamily: "Playfair Display, serif",
            color: "var(--text-primary)",
          }}
        >
          Every Score{" "}
          <span className="gold-gradient-text">Makes a Difference</span>
        </h2>
        <p
          className="text-sm mb-10 max-w-md mx-auto"
          style={{ color: "var(--text-secondary)" }}
        >
          Join 5,200+ golfers turning Stableford scores into charitable impact
          every single month.
        </p>
        <button
          type="button"
          onClick={() => navigate("/signup")}
          data-ocid="cta.primary_button"
          className="btn-gold px-10 py-4 text-sm inline-flex items-center gap-2 mx-auto"
        >
          <Star size={16} /> Start Your Impact
        </button>
      </section>
    </div>
  );
}
