import { Filter, Heart, Search, Star } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "../components/Router";
import { useApp } from "../context/AppContext";

export default function CharitiesPage() {
  const { charities } = useApp();
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const categories = [
    "All",
    ...Array.from(new Set(charities.map((c) => c.category))),
  ];
  const filtered = charities.filter(
    (c) =>
      c.active &&
      (selectedCategory === "All" || c.category === selectedCategory) &&
      (c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.description.toLowerCase().includes(search.toLowerCase())),
  );

  return (
    <div
      className="min-h-screen py-12 px-4"
      style={{ background: "var(--bg-outer)" }}
    >
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <p
            className="text-xs font-bold tracking-[0.2em] uppercase mb-3"
            style={{ color: "var(--gold)" }}
          >
            Make Your Impact
          </p>
          <h1
            className="text-4xl lg:text-5xl font-black mb-4"
            style={{
              fontFamily: "Playfair Display, serif",
              color: "var(--text-primary)",
            }}
          >
            Our Charity Partners
          </h1>
          <p
            className="text-sm max-w-lg mx-auto"
            style={{ color: "var(--text-secondary)" }}
          >
            A portion of every subscription goes directly to the charity of your
            choice. Explore our partners and find a cause that moves you.
          </p>
        </div>

        {/* Search & filter */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          <div className="relative flex-1">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2"
              style={{ color: "var(--text-secondary)" }}
            />
            <input
              type="text"
              placeholder="Search charities..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              data-ocid="charities.search_input"
              className="w-full pl-9 pr-4 py-2.5 rounded-xl text-sm focus:outline-none"
              style={{
                border: "1px solid var(--border-color)",
                background: "var(--bg-card)",
                color: "var(--text-primary)",
              }}
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((cat) => (
              <button
                type="button"
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                data-ocid="charities.tab"
                className="text-xs px-3 py-2 rounded-lg font-semibold tracking-wide uppercase transition-all"
                style={{
                  background:
                    selectedCategory === cat ? "var(--gold)" : "var(--bg-card)",
                  color:
                    selectedCategory === cat
                      ? "#0E2A20"
                      : "var(--text-secondary)",
                  border:
                    selectedCategory === cat
                      ? "1px solid var(--gold)"
                      : "1px solid var(--border-color)",
                }}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((charity, i) => (
            <div
              key={charity.id}
              data-ocid={`charities.item.${i + 1}`}
              className="rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] cursor-pointer group"
              style={{
                background: "var(--bg-card)",
                border: "1px solid var(--border-color)",
                boxShadow: "0 4px 24px rgba(0,0,0,0.4)",
              }}
              onClick={() => navigate(`/charities/${charity.id}`)}
              onKeyDown={(e) =>
                e.key === "Enter" && navigate(`/charities/${charity.id}`)
              }
            >
              <div
                className="h-44 flex items-center justify-center relative overflow-hidden"
                style={{
                  background: "linear-gradient(135deg, #0B2F28, #163d30)",
                }}
              >
                <img
                  src={charity.imageUrl}
                  alt={charity.name}
                  className="absolute inset-0 w-full h-full object-cover opacity-50"
                />
                <Heart
                  size={36}
                  className="relative z-10 opacity-40"
                  style={{ color: "var(--gold)" }}
                />
                {charity.featured && (
                  <div
                    className="absolute top-3 left-3 flex items-center gap-1 px-2 py-1 rounded-full text-xs font-bold z-10"
                    style={{
                      background: "rgba(200,163,106,0.9)",
                      color: "#0E2A20",
                    }}
                  >
                    <Star size={10} /> Featured
                  </div>
                )}
                <div
                  className="absolute top-3 right-3 px-2 py-1 rounded-full text-xs z-10"
                  style={{
                    background: "rgba(0,0,0,0.6)",
                    color: "var(--text-secondary)",
                  }}
                >
                  {charity.category}
                </div>
              </div>
              <div className="p-5">
                <h3
                  className="font-bold mb-2 transition-colors group-hover:text-gold"
                  style={{
                    fontFamily: "Playfair Display, serif",
                    color: "var(--text-primary)",
                  }}
                >
                  {charity.name}
                </h3>
                <p
                  className="text-xs leading-relaxed mb-4 line-clamp-3"
                  style={{ color: "var(--text-secondary)" }}
                >
                  {charity.description}
                </p>
                <div className="flex items-center justify-between">
                  <span
                    className="text-xs font-bold"
                    style={{ color: "var(--gold)" }}
                  >
                    £{(charity.totalRaised ?? 0).toLocaleString()} raised
                  </span>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigate("/signup");
                    }}
                    data-ocid="charities.primary_button"
                    className="text-xs px-3 py-1.5 rounded-lg font-semibold transition-colors"
                    style={{
                      background: "rgba(200,163,106,0.15)",
                      color: "var(--gold)",
                      border: "1px solid rgba(200,163,106,0.3)",
                    }}
                  >
                    Support This Cause
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16" data-ocid="charities.empty_state">
            <Filter
              size={36}
              className="mx-auto mb-3"
              style={{ color: "var(--text-secondary)" }}
            />
            <p style={{ color: "var(--text-secondary)" }}>
              No charities match your search.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
