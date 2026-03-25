import {
  AlertCircle,
  CheckCircle,
  Star,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";
import { useNavigate } from "../components/Router";

export default function HowItWorksPage() {
  const navigate = useNavigate();

  const prizeTable = [
    {
      match: "5 Numbers",
      pool: "40%",
      example: "£4,000",
      rollover: "Yes (Jackpot)",
      color: "text-gold",
    },
    {
      match: "4 Numbers",
      pool: "35%",
      example: "£3,500",
      rollover: "No",
      color: "text-white",
    },
    {
      match: "3 Numbers",
      pool: "25%",
      example: "£2,500",
      rollover: "No",
      color: "text-white",
    },
  ];

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ background: "var(--bg-outer)" }}
    >
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p
            className="text-xs font-bold tracking-widest uppercase mb-2"
            style={{ color: "var(--gold)" }}
          >
            Everything You Need to Know
          </p>
          <h1
            className="text-4xl lg:text-5xl font-black mb-4"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "var(--text-primary)",
            }}
          >
            How It Works
          </h1>
          <p
            className="text-sm max-w-lg mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            The complete guide to scoring, drawing, winning, and giving back on
            Tee Off &amp; Give.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-4 mb-12">
          {[
            {
              step: 1,
              icon: Users,
              title: "Subscribe",
              desc: "Choose a monthly (£15) or yearly (£120) plan. At signup, select the charity you wish to support. A minimum of 10% of your subscription goes directly to them — you can increase this at any time.",
            },
            {
              step: 2,
              icon: TrendingUp,
              title: "Log Your Scores",
              desc: "After each round, enter your Stableford score (1–45) and the date played. We keep only your latest 5 scores. These 5 scores become your entry numbers for that month's draw.",
            },
            {
              step: 3,
              icon: Trophy,
              title: "Monthly Draw",
              desc: "At the end of each month, 5 numbers are drawn (either randomly or algorithmically weighted). We compare them to every subscriber's 5 most recent scores. Matches win prizes.",
            },
            {
              step: 4,
              icon: Star,
              title: "Claim Your Prize",
              desc: "Winners are notified and must upload a screenshot of their scores from the golf platform as proof. Once verified by our admin team, prizes are paid out.",
            },
          ].map(({ step, icon: Icon, title, desc }) => (
            <div
              key={step}
              className="rounded-2xl p-6 flex gap-5"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
              }}
            >
              <div
                className="w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0"
                style={{ background: "rgba(200,163,106,0.15)" }}
              >
                <Icon size={20} style={{ color: "var(--gold)" }} />
              </div>
              <div>
                <p
                  className="text-xs font-bold tracking-widest uppercase mb-1"
                  style={{ color: "var(--gold)" }}
                >
                  Step {step}
                </p>
                <h3
                  className="text-lg font-bold mb-2"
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
            </div>
          ))}
        </div>

        {/* Prize table */}
        <div
          className="rounded-2xl p-6 mb-8"
          style={{
            background: "var(--bg-card)",
            border: "1px solid var(--border-color)",
          }}
        >
          <h2
            className="text-2xl font-black mb-1"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "var(--text-primary)",
            }}
          >
            Prize Pool Distribution
          </h2>
          <p
            className="text-xs mb-5"
            style={{ color: "var(--text-secondary)" }}
          >
            Based on a £10,000 total prize pool with 667 active subscribers
          </p>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr
                  className="border-b"
                  style={{ borderColor: "var(--border-color)" }}
                >
                  {[
                    "Match Type",
                    "Pool Share",
                    "Example Prize",
                    "Rolls Over?",
                  ].map((h) => (
                    <th
                      key={h}
                      className="text-left py-2 pr-4 text-xs font-bold uppercase tracking-wider"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {prizeTable.map((row) => (
                  <tr
                    key={row.match}
                    className="border-b"
                    style={{ borderColor: "var(--border-color)" }}
                  >
                    <td className={`py-3 pr-4 font-bold ${row.color}`}>
                      {row.match}
                    </td>
                    <td
                      className="py-3 pr-4"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {row.pool}
                    </td>
                    <td
                      className="py-3 pr-4"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {row.example}
                    </td>
                    <td className="py-3">
                      {row.rollover === "Yes (Jackpot)" ? (
                        <span
                          className="flex items-center gap-1 text-xs"
                          style={{ color: "var(--gold)" }}
                        >
                          <CheckCircle size={12} /> {row.rollover}
                        </span>
                      ) : (
                        <span
                          className="flex items-center gap-1 text-xs"
                          style={{ color: "var(--text-secondary)" }}
                        >
                          <AlertCircle size={12} /> {row.rollover}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() => navigate("/signup")}
            data-ocid="howitworks.primary_button"
            className="btn-gold px-10 py-4 text-sm"
          >
            Start Playing &amp; Giving
          </button>
        </div>
      </div>
    </div>
  );
}
