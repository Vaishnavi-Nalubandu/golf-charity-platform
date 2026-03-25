import {
  Award,
  Calendar,
  CheckCircle,
  Edit2,
  Heart,
  Plus,
  Trash2,
  TrendingUp,
  Trophy,
  Upload,
} from "lucide-react";
import { useState } from "react";
import { useNavigate } from "../components/Router";
import { type GolfScore, useApp } from "../context/AppContext";

type Tab = "overview" | "scores" | "charity" | "draws" | "winnings";

export default function DashboardPage() {
  const { currentUser, charities, draws, winners, updateUserScores } = useApp();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<Tab>("overview");

  // Score form
  const [scoreValue, setScoreValue] = useState("");
  const [scoreDate, setScoreDate] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editValue, setEditValue] = useState("");
  const [editDate, setEditDate] = useState("");
  const [scoreSaved, setScoreSaved] = useState(false);

  // Charity
  const [contribPct, setContribPct] = useState(
    currentUser?.charityContributionPercent ?? 10,
  );

  if (!currentUser) return null;

  const myCharity = charities.find((c) => c.id === currentUser.charityId);
  const myWinnings = winners.filter((w) => w.userId === currentUser.id);
  const publishedDraws = draws.filter((d) => d.status === "published");
  const nextDraw = draws.find((d) => d.status === "pending");

  const addScore = () => {
    const val = Number.parseInt(scoreValue);
    if (Number.isNaN(val) || val < 1 || val > 45 || !scoreDate) return;
    const newScore: GolfScore = {
      id: Date.now().toString(),
      value: val,
      date: scoreDate,
    };
    const sorted = [...currentUser.scores, newScore].sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
    );
    const latest5 = sorted.slice(0, 5);
    updateUserScores(latest5);
    setScoreValue("");
    setScoreDate("");
    setScoreSaved(true);
    setTimeout(() => setScoreSaved(false), 2000);
  };

  const deleteScore = (id: string) => {
    updateUserScores(currentUser.scores.filter((s) => s.id !== id));
  };

  const saveEdit = () => {
    if (!editingId) return;
    const val = Number.parseInt(editValue);
    if (Number.isNaN(val) || val < 1 || val > 45 || !editDate) return;
    updateUserScores(
      currentUser.scores.map((s) =>
        s.id === editingId ? { ...s, value: val, date: editDate } : s,
      ),
    );
    setEditingId(null);
  };

  const tabs: { id: Tab; label: string; icon: typeof Trophy }[] = [
    { id: "overview", label: "Overview", icon: Trophy },
    { id: "scores", label: "Scores", icon: TrendingUp },
    { id: "charity", label: "Charity", icon: Heart },
    { id: "draws", label: "Draws", icon: Calendar },
    { id: "winnings", label: "Winnings", icon: Award },
  ];

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <p className="text-xs font-bold tracking-widest uppercase text-gold mb-1">
            Member Dashboard
          </p>
          <h1
            className="text-3xl font-black"
            style={{ fontFamily: "Playfair Display, serif" }}
          >
            Welcome, {currentUser.name.split(" ")[0]}
          </h1>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 mb-6 overflow-x-auto scrollbar-thin pb-1">
          {tabs.map((tab) => (
            <button
              type="button"
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider whitespace-nowrap transition-all ${
                activeTab === tab.id
                  ? "bg-gold text-black"
                  : "text-muted-green hover:text-white"
              }`}
              style={
                activeTab !== tab.id
                  ? { border: "1px solid var(--border-color)" }
                  : {}
              }
            >
              <tab.icon size={12} /> {tab.label}
            </button>
          ))}
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="card-glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-wider text-muted-green mb-3">
                Subscription
              </p>
              <div
                className={`inline-flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-bold uppercase mb-3 ${
                  currentUser.subscriptionStatus === "active"
                    ? "text-green-400"
                    : "text-red-400"
                }`}
                style={{
                  background:
                    currentUser.subscriptionStatus === "active"
                      ? "rgba(74,222,128,0.1)"
                      : "rgba(248,113,113,0.1)",
                }}
              >
                <div
                  className={`w-1.5 h-1.5 rounded-full ${currentUser.subscriptionStatus === "active" ? "bg-green-400" : "bg-red-400"}`}
                />
                {currentUser.subscriptionStatus}
              </div>
              <p className="text-sm font-bold text-white capitalize">
                {currentUser.subscriptionPlan} plan
              </p>
              {currentUser.subscriptionRenewalDate && (
                <p className="text-xs text-muted-green mt-1">
                  Renews{" "}
                  {new Date(
                    currentUser.subscriptionRenewalDate,
                  ).toLocaleDateString("en-GB")}
                </p>
              )}
            </div>

            <div className="card-glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-wider text-muted-green mb-3">
                Your Scores
              </p>
              <p className="text-3xl font-black text-gold mb-1">
                {currentUser.scores.length}
                <span className="text-base text-muted-green">/5</span>
              </p>
              <p className="text-xs text-muted-green">
                Scores logged for current draw
              </p>
              <button
                type="button"
                onClick={() => setActiveTab("scores")}
                className="mt-3 text-xs text-gold hover:underline"
              >
                Manage scores →
              </button>
            </div>

            <div className="card-glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-wider text-muted-green mb-3">
                Next Draw
              </p>
              {nextDraw ? (
                <>
                  <p className="text-sm font-bold text-white">
                    {nextDraw.month}
                  </p>
                  <p className="text-xs text-muted-green mt-1">
                    Prize pool:{" "}
                    <span className="text-gold font-bold">
                      £{nextDraw.prizePool.toLocaleString()}
                    </span>
                  </p>
                  <p className="text-xs text-muted-green">
                    Draw at end of month
                  </p>
                </>
              ) : (
                <p className="text-xs text-muted-green">No upcoming draw</p>
              )}
            </div>

            <div className="card-glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-wider text-muted-green mb-3">
                Charity
              </p>
              {myCharity ? (
                <>
                  <p className="text-sm font-bold text-white">
                    {myCharity.name}
                  </p>
                  <p className="text-xs text-gold mt-1">
                    {currentUser.charityContributionPercent}% of subscription
                  </p>
                </>
              ) : (
                <p className="text-xs text-muted-green">No charity selected</p>
              )}
            </div>

            <div className="card-glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-wider text-muted-green mb-3">
                Total Winnings
              </p>
              <p className="text-3xl font-black text-gold">
                £{currentUser.totalWinnings.toLocaleString()}
              </p>
              <p className="text-xs text-muted-green mt-1">
                {myWinnings.length} prize win
                {myWinnings.length !== 1 ? "s" : ""}
              </p>
            </div>

            <div className="card-glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-wider text-muted-green mb-3">
                Draws Entered
              </p>
              <p className="text-3xl font-black text-white">
                {publishedDraws.length}
              </p>
              <p className="text-xs text-muted-green mt-1">
                Historical draws participated
              </p>
            </div>
          </div>
        )}

        {/* Scores */}
        {activeTab === "scores" && (
          <div className="max-w-xl">
            <div className="card-glass rounded-2xl p-6 mb-5">
              <h3
                className="text-lg font-bold mb-4"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Log a Score
              </h3>
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label
                    htmlFor="score-value"
                    className="text-xs uppercase tracking-wider text-muted-green mb-1 block"
                  >
                    Score (1-45)
                  </label>
                  <input
                    id="score-value"
                    type="number"
                    min={1}
                    max={45}
                    value={scoreValue}
                    onChange={(e) => setScoreValue(e.target.value)}
                    placeholder="e.g. 32"
                    className="w-full px-3 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid var(--border-color)",
                    }}
                  />
                </div>
                <div>
                  <label
                    htmlFor="score-date"
                    className="text-xs uppercase tracking-wider text-muted-green mb-1 block"
                  >
                    Date Played
                  </label>
                  <input
                    id="score-date"
                    type="date"
                    value={scoreDate}
                    onChange={(e) => setScoreDate(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl text-sm text-white focus:outline-none focus:ring-1 focus:ring-gold"
                    style={{
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid var(--border-color)",
                      colorScheme: "dark",
                    }}
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={addScore}
                className="btn-gold w-full py-2.5 text-xs flex items-center justify-center gap-2"
              >
                {scoreSaved ? (
                  <>
                    <CheckCircle size={14} /> Saved!
                  </>
                ) : (
                  <>
                    <Plus size={14} /> Add Score
                  </>
                )}
              </button>
              <p className="text-xs text-muted-green mt-2 text-center">
                You can store up to 5 scores. The oldest is replaced
                automatically.
              </p>
            </div>

            <div className="space-y-2">
              {currentUser.scores.length === 0 && (
                <div className="card-glass rounded-xl p-6 text-center">
                  <TrendingUp
                    size={28}
                    className="text-muted-green mx-auto mb-2"
                  />
                  <p className="text-sm text-muted-green">
                    No scores yet. Log your first round above!
                  </p>
                </div>
              )}
              {currentUser.scores.map((score) => (
                <div key={score.id} className="card-glass rounded-xl p-4">
                  {editingId === score.id ? (
                    <div className="flex gap-2">
                      <input
                        type="number"
                        min={1}
                        max={45}
                        value={editValue}
                        onChange={(e) => setEditValue(e.target.value)}
                        className="w-20 px-2 py-1.5 rounded text-sm text-white focus:outline-none"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid var(--border-color)",
                        }}
                      />
                      <input
                        type="date"
                        value={editDate}
                        onChange={(e) => setEditDate(e.target.value)}
                        className="flex-1 px-2 py-1.5 rounded text-sm text-white focus:outline-none"
                        style={{
                          background: "rgba(255,255,255,0.05)",
                          border: "1px solid var(--border-color)",
                          colorScheme: "dark",
                        }}
                      />
                      <button
                        type="button"
                        onClick={saveEdit}
                        className="btn-gold text-xs px-3 py-1.5"
                      >
                        Save
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="btn-outline-light text-xs px-3 py-1.5"
                      >
                        Cancel
                      </button>
                    </div>
                  ) : (
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className="w-10 h-10 rounded-full flex items-center justify-center font-black text-lg text-gold"
                          style={{ background: "rgba(201,162,74,0.15)" }}
                        >
                          {score.value}
                        </div>
                        <div>
                          <p className="text-sm font-bold text-white">
                            {score.value} points
                          </p>
                          <p className="text-xs text-muted-green">
                            {new Date(score.date).toLocaleDateString("en-GB", {
                              day: "numeric",
                              month: "short",
                              year: "numeric",
                            })}
                          </p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={() => {
                            setEditingId(score.id);
                            setEditValue(score.value.toString());
                            setEditDate(score.date);
                          }}
                          className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/10 transition-colors"
                        >
                          <Edit2 size={13} className="text-muted-green" />
                        </button>
                        <button
                          type="button"
                          onClick={() => deleteScore(score.id)}
                          className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 size={13} className="text-red-400" />
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Charity */}
        {activeTab === "charity" && (
          <div className="max-w-xl">
            <div className="card-glass rounded-2xl p-6 mb-5">
              <h3
                className="text-lg font-bold mb-4"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Your Charity
              </h3>
              {myCharity ? (
                <div className="flex items-start gap-4 mb-5">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(201,162,74,0.15)" }}
                  >
                    <Heart size={24} className="text-gold" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">{myCharity.name}</h4>
                    <p className="text-xs text-muted-green mt-1">
                      {myCharity.category}
                    </p>
                    <p className="text-xs text-muted-green mt-2 leading-relaxed line-clamp-2">
                      {myCharity.description}
                    </p>
                  </div>
                </div>
              ) : (
                <p className="text-muted-green text-sm mb-4">
                  No charity selected.
                </p>
              )}
              <div className="mb-5">
                <label
                  htmlFor="contrib-range"
                  className="text-xs uppercase tracking-wider text-muted-green mb-2 block"
                >
                  Contribution Percentage:{" "}
                  <span className="text-gold font-bold">{contribPct}%</span>
                </label>
                <input
                  id="contrib-range"
                  type="range"
                  min={10}
                  max={50}
                  value={contribPct}
                  onChange={(e) => setContribPct(+e.target.value)}
                  className="w-full accent-yellow-500"
                />
                <div className="flex justify-between text-xs text-muted-green mt-1">
                  <span>10% (min)</span>
                  <span>50%</span>
                </div>
              </div>
              <div className="flex gap-3">
                <button
                  type="button"
                  className="btn-gold flex-1 py-2.5 text-xs"
                >
                  Save Changes
                </button>
                <button
                  type="button"
                  onClick={() => navigate("/charities")}
                  className="btn-outline-light flex-1 py-2.5 text-xs"
                >
                  Change Charity
                </button>
              </div>
            </div>
            <div className="card-glass rounded-xl p-4">
              <p className="text-xs text-muted-green">
                Want to make an additional donation?
              </p>
              <button
                type="button"
                className="mt-2 text-xs text-gold hover:underline"
              >
                Make independent donation →
              </button>
            </div>
          </div>
        )}

        {/* Draws */}
        {activeTab === "draws" && (
          <div className="space-y-4">
            {publishedDraws.length === 0 && (
              <p className="text-muted-green">No draws published yet.</p>
            )}
            {publishedDraws.map((draw) => {
              const myScoreVals = currentUser.scores.map((s) => s.value);
              const matches = draw.drawnNumbers.filter((n) =>
                myScoreVals.includes(n),
              ).length;
              return (
                <div key={draw.id} className="card-glass rounded-2xl p-6">
                  <div className="flex items-start justify-between flex-wrap gap-3">
                    <div>
                      <h3
                        className="font-bold text-white text-lg"
                        style={{ fontFamily: "Playfair Display, serif" }}
                      >
                        {draw.month} Draw
                      </h3>
                      <p className="text-xs text-muted-green mt-1">
                        Published{" "}
                        {draw.publishedAt
                          ? new Date(draw.publishedAt).toLocaleDateString(
                              "en-GB",
                            )
                          : "—"}
                      </p>
                    </div>
                    <div
                      className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold"
                      style={{
                        background:
                          matches >= 3
                            ? "rgba(201,162,74,0.15)"
                            : "rgba(255,255,255,0.05)",
                      }}
                    >
                      <Trophy
                        size={12}
                        className={
                          matches >= 3 ? "text-gold" : "text-muted-green"
                        }
                      />
                      <span
                        className={
                          matches >= 3 ? "text-gold" : "text-muted-green"
                        }
                      >
                        {matches} match{matches !== 1 ? "es" : ""}
                      </span>
                    </div>
                  </div>
                  <div className="mt-4">
                    <p className="text-xs uppercase tracking-wider text-muted-green mb-2">
                      Drawn Numbers
                    </p>
                    <div className="flex gap-2">
                      {draw.drawnNumbers.map((n) => (
                        <div
                          key={n}
                          className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold ${
                            myScoreVals.includes(n)
                              ? "bg-gold text-black"
                              : "text-white"
                          }`}
                          style={
                            !myScoreVals.includes(n)
                              ? { border: "1px solid var(--border-color)" }
                              : {}
                          }
                        >
                          {n}
                        </div>
                      ))}
                    </div>
                  </div>
                  <div className="mt-3">
                    <p className="text-xs text-muted-green">
                      Prize pool:{" "}
                      <span className="text-white font-bold">
                        £{draw.prizePool.toLocaleString()}
                      </span>
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Winnings */}
        {activeTab === "winnings" && (
          <div className="space-y-4">
            <div className="card-glass rounded-2xl p-5">
              <p className="text-xs uppercase tracking-wider text-muted-green mb-1">
                Total Won
              </p>
              <p className="text-4xl font-black text-gold">
                £{currentUser.totalWinnings.toLocaleString()}
              </p>
            </div>
            {myWinnings.length === 0 && (
              <div className="card-glass rounded-xl p-8 text-center">
                <Trophy size={32} className="text-muted-green mx-auto mb-3" />
                <p className="text-muted-green">
                  No winnings yet. Keep logging those scores!
                </p>
              </div>
            )}
            {myWinnings.map((w) => (
              <div key={w.id} className="card-glass rounded-2xl p-5">
                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div>
                    <p className="font-bold text-white">
                      {w.matchCount}-Match Prize — Draw {w.drawId}
                    </p>
                    <p className="text-xs text-gold mt-1">
                      £{w.prizeAmount.toLocaleString()}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <span
                      className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                        w.verificationStatus === "approved"
                          ? "text-green-400"
                          : w.verificationStatus === "rejected"
                            ? "text-red-400"
                            : "text-yellow-400"
                      }`}
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    >
                      {w.verificationStatus}
                    </span>
                    <span
                      className={`px-2 py-1 rounded text-xs font-bold uppercase ${
                        w.paymentStatus === "paid"
                          ? "text-green-400"
                          : "text-yellow-400"
                      }`}
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    >
                      {w.paymentStatus}
                    </span>
                  </div>
                </div>
                {w.verificationStatus === "pending" && (
                  <button
                    type="button"
                    className="mt-3 btn-outline-light text-xs px-4 py-2 flex items-center gap-2"
                  >
                    <Upload size={12} /> Upload Proof
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
