import {
  BarChart3,
  CheckCircle,
  DollarSign,
  Edit2,
  Heart,
  Menu,
  Play,
  Plus,
  Trash2,
  TrendingUp,
  Trophy,
  Users,
  X,
  XCircle,
  Zap,
} from "lucide-react";
import { useState } from "react";
import {
  type Charity,
  type DrawRecord,
  type UserProfile,
  type Winner,
  useApp,
} from "../context/AppContext";

type AdminTab = "overview" | "users" | "draws" | "charities" | "winners";

function randomDraw(): number[] {
  const nums: number[] = [];
  while (nums.length < 5) {
    const n = Math.floor(Math.random() * 45) + 1;
    if (!nums.includes(n)) nums.push(n);
  }
  return nums.sort((a, b) => a - b);
}

function algorithmicDraw(users: UserProfile[]): number[] {
  const freq: Record<number, number> = {};
  for (const u of users) {
    for (const s of u.scores) {
      freq[s.value] = (freq[s.value] || 0) + 1;
    }
  }
  const sorted = Object.entries(freq).sort((a, b) => +b[1] - +a[1]);
  const pool = sorted.slice(0, 10).map(([k]) => +k);
  const result: number[] = [];
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  while (result.length < 5 && shuffled.length > 0) {
    const n = shuffled.pop()!;
    if (!result.includes(n)) result.push(n);
  }
  while (result.length < 5) {
    const n = Math.floor(Math.random() * 45) + 1;
    if (!result.includes(n)) result.push(n);
  }
  return result.sort((a, b) => a - b);
}

export default function AdminPage() {
  const {
    users,
    draws,
    setDraws,
    winners,
    setWinners,
    charities,
    setCharities,
    totalCharityContributions,
    jackpotCarryForward,
    setJackpotCarryForward,
  } = useApp();
  const [activeTab, setActiveTab] = useState<AdminTab>("overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Draw management
  const [drawLogic, setDrawLogic] = useState<"random" | "algorithmic">(
    "random",
  );
  const [simResult, setSimResult] = useState<number[] | null>(null);
  const [simWinners, setSimWinners] = useState<
    { user: UserProfile; matches: number; prize: number }[]
  >([]);

  // Charity form
  const [editingCharity, setEditingCharity] = useState<Charity | null>(null);
  const [charityForm, setCharityForm] = useState({
    name: "",
    description: "",
    category: "",
    featured: false,
  });
  const [showCharityForm, setShowCharityForm] = useState(false);

  const activeSubscribers = users.filter(
    (u) => u.subscriptionStatus === "active",
  );
  const totalPrizePool = draws.reduce((sum, d) => sum + d.prizePool, 0);

  const runSimulation = () => {
    const nums = drawLogic === "random" ? randomDraw() : algorithmicDraw(users);
    setSimResult(nums);
    const prizePool = 7500;
    const jackpot = prizePool * 0.4 + jackpotCarryForward;
    const tier4 = prizePool * 0.35;
    const tier3 = prizePool * 0.25;
    const ws = users
      .filter((u) => u.subscriptionStatus === "active")
      .map((u) => {
        const matches = u.scores
          .map((s) => s.value)
          .filter((v) => nums.includes(v)).length;
        return { user: u, matches, prize: 0 };
      })
      .filter((r) => r.matches >= 3);

    const w5 = ws.filter((r) => r.matches === 5);
    const w4 = ws.filter((r) => r.matches === 4);
    const w3 = ws.filter((r) => r.matches === 3);

    if (w5.length) {
      for (const r of w5) r.prize = jackpot / w5.length;
    }
    if (w4.length) {
      for (const r of w4) r.prize = tier4 / w4.length;
    }
    if (w3.length) {
      for (const r of w3) r.prize = tier3 / w3.length;
    }

    setSimWinners([...w5, ...w4, ...w3]);
  };

  const publishDraw = () => {
    if (!simResult) return;
    const pending = draws.find((d) => d.status === "pending");
    if (!pending) return;
    const prizePool = 7500;
    const jackpot = prizePool * 0.4 + jackpotCarryForward;
    const tier4 = prizePool * 0.35;
    const tier3 = prizePool * 0.25;

    const updated: DrawRecord = {
      ...pending,
      status: "published",
      drawnNumbers: simResult,
      drawLogic,
      jackpotAmount: jackpot,
      tier4Amount: tier4,
      tier3Amount: tier3,
      prizePool,
      publishedAt: new Date().toISOString().split("T")[0],
    };
    setDraws((prev) => prev.map((d) => (d.id === pending.id ? updated : d)));

    // Create winners
    const newWinners: Winner[] = simWinners.map((r, i) => ({
      id: `w${Date.now()}${i}`,
      drawId: pending.id,
      userId: r.user.id,
      userName: r.user.name,
      matchCount: r.matches,
      prizeAmount: r.prize,
      verificationStatus: "pending",
      paymentStatus: "pending",
    }));
    setWinners((prev) => [...prev, ...newWinners]);

    const has5Match = simWinners.some((r) => r.matches === 5);
    if (!has5Match)
      setJackpotCarryForward(jackpotCarryForward + prizePool * 0.4);
    else setJackpotCarryForward(0);

    setSimResult(null);
    setSimWinners([]);
  };

  const updateWinnerStatus = (
    id: string,
    field: "verificationStatus" | "paymentStatus",
    value: string,
  ) => {
    setWinners((prev) =>
      prev.map((w) => (w.id === id ? { ...w, [field]: value } : w)),
    );
  };

  const saveCharity = () => {
    if (editingCharity) {
      setCharities((prev) =>
        prev.map((c) =>
          c.id === editingCharity.id
            ? { ...editingCharity, ...charityForm }
            : c,
        ),
      );
    } else {
      const newCharity: Charity = {
        id: `c${Date.now()}`,
        ...charityForm,
        imageUrl: "",
        websiteUrl: "#",
        active: true,
        events: [],
        totalRaised: 0,
      };
      setCharities((prev) => [...prev, newCharity]);
    }
    setShowCharityForm(false);
    setEditingCharity(null);
    setCharityForm({
      name: "",
      description: "",
      category: "",
      featured: false,
    });
  };

  const deleteCharity = (id: string) =>
    setCharities((prev) => prev.filter((c) => c.id !== id));

  const navItems: { id: AdminTab; label: string; icon: typeof BarChart3 }[] = [
    { id: "overview", label: "Overview", icon: BarChart3 },
    { id: "users", label: "Users", icon: Users },
    { id: "draws", label: "Draws", icon: Trophy },
    { id: "charities", label: "Charities", icon: Heart },
    { id: "winners", label: "Winners", icon: CheckCircle },
  ];

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <aside
        className={`fixed lg:relative inset-y-0 left-0 z-40 w-56 flex-shrink-0 flex flex-col transition-transform lg:translate-x-0 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          background: "#040F0D",
          borderRight: "1px solid var(--border-color)",
          paddingTop: 64,
        }}
      >
        <div className="p-4">
          <p className="text-xs font-bold tracking-widest uppercase text-gold mb-4">
            Admin Panel
          </p>
          {navItems.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => {
                setActiveTab(item.id);
                setSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl mb-1 text-sm font-medium transition-all text-left ${
                activeTab === item.id
                  ? "bg-gold text-black font-bold"
                  : "text-muted-green hover:text-white hover:bg-white/5"
              }`}
            >
              <item.icon size={16} /> {item.label}
            </button>
          ))}
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-30 bg-black/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          onKeyDown={(e) => e.key === "Escape" && setSidebarOpen(false)}
          role="button"
          tabIndex={0}
        />
      )}

      {/* Main content */}
      <main className="flex-1 p-4 sm:p-8 overflow-auto">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1
              className="text-2xl font-black"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Admin Dashboard
            </h1>
            <p className="text-xs text-muted-green">
              Manage users, draws, charities, and winners
            </p>
          </div>
          <button
            type="button"
            className="lg:hidden p-2 rounded-lg hover:bg-white/10"
            onClick={() => setSidebarOpen(!sidebarOpen)}
          >
            {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Overview */}
        {activeTab === "overview" && (
          <div>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                {
                  icon: Users,
                  label: "Active Subscribers",
                  value: activeSubscribers.length,
                  sub: `${users.length} total users`,
                },
                {
                  icon: DollarSign,
                  label: "Total Prize Pool",
                  value: `£${totalPrizePool.toLocaleString()}`,
                  sub: `£${jackpotCarryForward.toLocaleString()} jackpot carry`,
                },
                {
                  icon: Heart,
                  label: "Charity Contributions",
                  value: `£${Math.round(totalCharityContributions).toLocaleString()}`,
                  sub: "Estimated total",
                },
                {
                  icon: Trophy,
                  label: "Draws Run",
                  value: draws.filter((d) => d.status === "published").length,
                  sub: `${draws.filter((d) => d.status === "pending").length} pending`,
                },
              ].map(({ icon: Icon, label, value, sub }) => (
                <div key={label} className="card-glass rounded-2xl p-5">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center mb-3"
                    style={{ background: "rgba(201,162,74,0.15)" }}
                  >
                    <Icon size={16} className="text-gold" />
                  </div>
                  <p className="text-xs text-muted-green mb-1">{label}</p>
                  <p className="text-xl font-black text-white">{value}</p>
                  <p className="text-xs text-muted-green mt-1">{sub}</p>
                </div>
              ))}
            </div>

            {/* Draw stats */}
            <div className="card-glass rounded-2xl p-6">
              <h3
                className="text-lg font-bold mb-4"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Draw Statistics
              </h3>
              <div className="space-y-2">
                {draws
                  .filter((d) => d.status === "published")
                  .map((draw) => (
                    <div
                      key={draw.id}
                      className="flex items-center justify-between p-3 rounded-xl"
                      style={{
                        background: "rgba(255,255,255,0.03)",
                        border: "1px solid var(--border-color)",
                      }}
                    >
                      <div>
                        <p className="text-sm font-bold text-white">
                          {draw.month}
                        </p>
                        <p className="text-xs text-muted-green">
                          {draw.drawLogic} draw · {draw.drawnNumbers.join(", ")}
                        </p>
                      </div>
                      <p className="text-sm font-bold text-gold">
                        £{draw.prizePool.toLocaleString()}
                      </p>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        )}

        {/* Users */}
        {activeTab === "users" && (
          <div className="card-glass rounded-2xl overflow-hidden">
            <div className="p-4 border-b border-panel">
              <h3 className="font-bold text-white">User Management</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-panel">
                    {[
                      "Name",
                      "Status",
                      "Plan",
                      "Scores",
                      "Charity",
                      "Contribution",
                      "Winnings",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-xs uppercase tracking-wider text-muted-green font-bold"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr
                      key={user.id}
                      className="border-b border-panel hover:bg-white/3"
                    >
                      <td className="px-4 py-3">
                        <p className="font-bold text-white">{user.name}</p>
                        <p className="text-xs text-muted-green">{user.email}</p>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${
                            user.subscriptionStatus === "active"
                              ? "text-green-400"
                              : "text-red-400"
                          }`}
                          style={{
                            background:
                              user.subscriptionStatus === "active"
                                ? "rgba(74,222,128,0.1)"
                                : "rgba(248,113,113,0.1)",
                          }}
                        >
                          {user.subscriptionStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3 text-white capitalize">
                        {user.subscriptionPlan || "—"}
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1">
                          {user.scores.length > 0 ? (
                            user.scores.slice(0, 3).map((s) => (
                              <span
                                key={s.id}
                                className="text-xs px-1.5 py-0.5 rounded font-bold text-gold"
                                style={{ background: "rgba(201,162,74,0.15)" }}
                              >
                                {s.value}
                              </span>
                            ))
                          ) : (
                            <span className="text-xs text-muted-green">
                              None
                            </span>
                          )}
                          {user.scores.length > 3 && (
                            <span className="text-xs text-muted-green">
                              +{user.scores.length - 3}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="px-4 py-3 text-xs text-white">
                        {user.charityId
                          ? charities.find((c) => c.id === user.charityId)
                              ?.name || "—"
                          : "—"}
                      </td>
                      <td className="px-4 py-3 text-xs text-gold">
                        {user.charityContributionPercent}%
                      </td>
                      <td className="px-4 py-3 text-sm font-bold text-gold">
                        £{user.totalWinnings.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Draws */}
        {activeTab === "draws" && (
          <div className="space-y-6">
            {/* Configure */}
            <div className="card-glass rounded-2xl p-6">
              <h3
                className="text-lg font-bold mb-4"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Configure Draw
              </h3>
              <div className="flex gap-3 mb-4">
                {(["random", "algorithmic"] as const).map((logic) => (
                  <button
                    type="button"
                    key={logic}
                    onClick={() => setDrawLogic(logic)}
                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-medium capitalize transition-all ${
                      drawLogic === logic
                        ? "bg-gold text-black"
                        : "btn-outline-light"
                    }`}
                  >
                    {logic === "random" ? (
                      <Zap size={14} />
                    ) : (
                      <TrendingUp size={14} />
                    )}{" "}
                    {logic}
                  </button>
                ))}
              </div>
              <p className="text-xs text-muted-green mb-4">
                {drawLogic === "random"
                  ? "Standard lottery: 5 random numbers drawn from 1-45."
                  : "Algorithmic: weighted draw based on most frequently logged scores across all subscribers."}
              </p>
              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={runSimulation}
                  className="btn-outline-light text-xs px-5 py-2.5 flex items-center gap-2"
                >
                  <Play size={14} /> Run Simulation
                </button>
                {simResult && (
                  <button
                    type="button"
                    onClick={publishDraw}
                    className="btn-gold text-xs px-5 py-2.5 flex items-center gap-2"
                  >
                    <CheckCircle size={14} /> Publish Results
                  </button>
                )}
              </div>
            </div>

            {/* Simulation results */}
            {simResult && (
              <div className="card-glass rounded-2xl p-6">
                <div className="flex items-center gap-2 mb-2">
                  <span
                    className="px-2 py-0.5 rounded text-xs font-bold uppercase"
                    style={{
                      background: "rgba(201,162,74,0.2)",
                      color: "var(--gold)",
                    }}
                  >
                    Simulation
                  </span>
                  <h3
                    className="text-lg font-bold"
                    style={{ fontFamily: "Playfair Display, serif" }}
                  >
                    Preview Results
                  </h3>
                </div>
                <div className="flex gap-2 mb-5">
                  {simResult.map((n) => (
                    <div
                      key={n}
                      className="w-10 h-10 rounded-full flex items-center justify-center font-black text-black bg-gold"
                    >
                      {n}
                    </div>
                  ))}
                </div>
                <h4 className="text-sm font-bold text-white mb-3">
                  Potential Winners ({simWinners.length})
                </h4>
                {simWinners.length === 0 ? (
                  <p className="text-xs text-muted-green">
                    No winners this draw.
                  </p>
                ) : (
                  <div className="space-y-2">
                    {simWinners.map((r) => (
                      <div
                        key={r.user.id}
                        className="flex items-center justify-between p-3 rounded-xl"
                        style={{
                          background: "rgba(255,255,255,0.03)",
                          border: "1px solid var(--border-color)",
                        }}
                      >
                        <div>
                          <p className="text-sm font-bold text-white">
                            {r.user.name}
                          </p>
                          <p className="text-xs text-muted-green">
                            Scores:{" "}
                            {r.user.scores.map((s) => s.value).join(", ")}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="text-sm font-bold text-gold">
                            {r.matches}-match
                          </p>
                          <p className="text-xs text-gold">
                            £{Math.round(r.prize).toLocaleString()}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}

            {/* Draw history */}
            <div className="card-glass rounded-2xl p-6">
              <h3
                className="text-lg font-bold mb-4"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Draw History
              </h3>
              <div className="space-y-2">
                {draws.map((draw) => (
                  <div
                    key={draw.id}
                    className="flex items-center justify-between p-3 rounded-xl"
                    style={{
                      background: "rgba(255,255,255,0.03)",
                      border: "1px solid var(--border-color)",
                    }}
                  >
                    <div>
                      <p className="text-sm font-bold text-white">
                        {draw.month}
                      </p>
                      <p className="text-xs text-muted-green">
                        {draw.drawLogic} ·{" "}
                        {draw.drawnNumbers.length > 0
                          ? draw.drawnNumbers.join(", ")
                          : "Not drawn"}
                      </p>
                    </div>
                    <span
                      className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${
                        draw.status === "published"
                          ? "text-green-400"
                          : draw.status === "simulation"
                            ? "text-yellow-400"
                            : "text-muted-green"
                      }`}
                      style={{ background: "rgba(255,255,255,0.05)" }}
                    >
                      {draw.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Charities */}
        {activeTab === "charities" && (
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3
                className="text-lg font-bold"
                style={{ fontFamily: "Playfair Display, serif" }}
              >
                Charity Management
              </h3>
              <button
                type="button"
                onClick={() => {
                  setShowCharityForm(true);
                  setEditingCharity(null);
                  setCharityForm({
                    name: "",
                    description: "",
                    category: "",
                    featured: false,
                  });
                }}
                className="btn-gold text-xs px-4 py-2 flex items-center gap-1.5"
              >
                <Plus size={12} /> Add Charity
              </button>
            </div>

            {showCharityForm && (
              <div className="card-glass rounded-2xl p-6 mb-4">
                <h4 className="font-bold mb-4">
                  {editingCharity ? "Edit Charity" : "Add New Charity"}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4">
                  <div>
                    <label
                      htmlFor="admin-charity-name"
                      className="text-xs uppercase tracking-wider text-muted-green mb-1 block"
                    >
                      Name
                    </label>
                    <input
                      id="admin-charity-name"
                      type="text"
                      value={charityForm.name}
                      onChange={(e) =>
                        setCharityForm((p) => ({ ...p, name: e.target.value }))
                      }
                      className="w-full px-3 py-2 rounded-xl text-sm text-white focus:outline-none"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid var(--border-color)",
                      }}
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="admin-charity-cat"
                      className="text-xs uppercase tracking-wider text-muted-green mb-1 block"
                    >
                      Category
                    </label>
                    <input
                      id="admin-charity-cat"
                      type="text"
                      value={charityForm.category}
                      onChange={(e) =>
                        setCharityForm((p) => ({
                          ...p,
                          category: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl text-sm text-white focus:outline-none"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid var(--border-color)",
                      }}
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label
                      htmlFor="admin-charity-desc"
                      className="text-xs uppercase tracking-wider text-muted-green mb-1 block"
                    >
                      Description
                    </label>
                    <textarea
                      id="admin-charity-desc"
                      rows={3}
                      value={charityForm.description}
                      onChange={(e) =>
                        setCharityForm((p) => ({
                          ...p,
                          description: e.target.value,
                        }))
                      }
                      className="w-full px-3 py-2 rounded-xl text-sm text-white focus:outline-none resize-none"
                      style={{
                        background: "rgba(255,255,255,0.05)",
                        border: "1px solid var(--border-color)",
                      }}
                    />
                  </div>
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      id="featured"
                      checked={charityForm.featured}
                      onChange={(e) =>
                        setCharityForm((p) => ({
                          ...p,
                          featured: e.target.checked,
                        }))
                      }
                      className="accent-yellow-500"
                    />
                    <label
                      htmlFor="featured"
                      className="text-sm text-muted-green"
                    >
                      Featured charity
                    </label>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button
                    type="button"
                    onClick={saveCharity}
                    className="btn-gold text-xs px-5 py-2"
                  >
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowCharityForm(false)}
                    className="btn-outline-light text-xs px-5 py-2"
                  >
                    Cancel
                  </button>
                </div>
              </div>
            )}

            <div className="card-glass rounded-2xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-panel">
                    {["Name", "Category", "Featured", "Status", "Actions"].map(
                      (h) => (
                        <th
                          key={h}
                          className="text-left px-4 py-3 text-xs uppercase tracking-wider text-muted-green font-bold"
                        >
                          {h}
                        </th>
                      ),
                    )}
                  </tr>
                </thead>
                <tbody>
                  {charities.map((charity) => (
                    <tr key={charity.id} className="border-b border-panel">
                      <td className="px-4 py-3">
                        <p className="font-bold text-white">{charity.name}</p>
                        <p className="text-xs text-muted-green line-clamp-1">
                          {charity.description}
                        </p>
                      </td>
                      <td className="px-4 py-3 text-xs text-white">
                        {charity.category}
                      </td>
                      <td className="px-4 py-3">
                        {charity.featured && (
                          <span className="text-xs text-gold">★</span>
                        )}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-xs font-bold ${charity.active ? "text-green-400" : "text-red-400"}`}
                        >
                          {charity.active ? "Active" : "Inactive"}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setEditingCharity(charity);
                              setCharityForm({
                                name: charity.name,
                                description: charity.description,
                                category: charity.category,
                                featured: charity.featured,
                              });
                              setShowCharityForm(true);
                            }}
                            className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-white/10"
                          >
                            <Edit2 size={12} className="text-muted-green" />
                          </button>
                          <button
                            type="button"
                            onClick={() => deleteCharity(charity.id)}
                            className="w-7 h-7 rounded-lg flex items-center justify-center hover:bg-red-500/10"
                          >
                            <Trash2 size={12} className="text-red-400" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Winners */}
        {activeTab === "winners" && (
          <div>
            <h3
              className="text-lg font-bold mb-4"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Winners Management
            </h3>
            <div className="card-glass rounded-2xl overflow-hidden">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-panel">
                    {[
                      "Winner",
                      "Draw",
                      "Match",
                      "Prize",
                      "Verification",
                      "Payment",
                      "Actions",
                    ].map((h) => (
                      <th
                        key={h}
                        className="text-left px-4 py-3 text-xs uppercase tracking-wider text-muted-green font-bold"
                      >
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {winners.map((winner) => (
                    <tr key={winner.id} className="border-b border-panel">
                      <td className="px-4 py-3 font-bold text-white">
                        {winner.userName}
                      </td>
                      <td className="px-4 py-3 text-xs text-muted-green">
                        {winner.drawId}
                      </td>
                      <td className="px-4 py-3">
                        <span className="text-xs font-bold text-gold">
                          {winner.matchCount}-match
                        </span>
                      </td>
                      <td className="px-4 py-3 text-sm font-bold text-gold">
                        £{Math.round(winner.prizeAmount).toLocaleString()}
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${
                            winner.verificationStatus === "approved"
                              ? "text-green-400"
                              : winner.verificationStatus === "rejected"
                                ? "text-red-400"
                                : "text-yellow-400"
                          }`}
                          style={{ background: "rgba(255,255,255,0.05)" }}
                        >
                          {winner.verificationStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <span
                          className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${
                            winner.paymentStatus === "paid"
                              ? "text-green-400"
                              : "text-yellow-400"
                          }`}
                          style={{ background: "rgba(255,255,255,0.05)" }}
                        >
                          {winner.paymentStatus}
                        </span>
                      </td>
                      <td className="px-4 py-3">
                        <div className="flex gap-1.5 flex-wrap">
                          {winner.verificationStatus === "pending" && (
                            <>
                              <button
                                type="button"
                                onClick={() =>
                                  updateWinnerStatus(
                                    winner.id,
                                    "verificationStatus",
                                    "approved",
                                  )
                                }
                                className="flex items-center gap-1 text-xs px-2 py-1 rounded font-medium text-green-400 hover:bg-green-400/10 transition-colors"
                              >
                                <CheckCircle size={11} /> Approve
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  updateWinnerStatus(
                                    winner.id,
                                    "verificationStatus",
                                    "rejected",
                                  )
                                }
                                className="flex items-center gap-1 text-xs px-2 py-1 rounded font-medium text-red-400 hover:bg-red-400/10 transition-colors"
                              >
                                <XCircle size={11} /> Reject
                              </button>
                            </>
                          )}
                          {winner.paymentStatus === "pending" &&
                            winner.verificationStatus === "approved" && (
                              <button
                                type="button"
                                onClick={() =>
                                  updateWinnerStatus(
                                    winner.id,
                                    "paymentStatus",
                                    "paid",
                                  )
                                }
                                className="flex items-center gap-1 text-xs px-2 py-1 rounded font-medium text-gold hover:bg-gold/10 transition-colors"
                              >
                                <DollarSign size={11} /> Mark Paid
                              </button>
                            )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
