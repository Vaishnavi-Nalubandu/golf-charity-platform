import { ArrowLeft, Calendar, ExternalLink, Heart } from "lucide-react";
import { useLocation, useNavigate } from "../components/Router";
import { useApp } from "../context/AppContext";

export default function CharityProfilePage() {
  const { charities } = useApp();
  const navigate = useNavigate();
  const location = useLocation();
  const id = location.split("/charities/")[1]?.split("?")[0];
  const charity = charities.find((c) => c.id === id);

  if (!charity)
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <p className="text-muted-green mb-4">Charity not found.</p>
          <button
            type="button"
            onClick={() => navigate("/charities")}
            className="btn-outline-light text-xs px-5 py-2"
          >
            Back to Charities
          </button>
        </div>
      </div>
    );

  return (
    <div className="min-h-screen py-12 px-4">
      <div className="max-w-4xl mx-auto">
        <button
          type="button"
          onClick={() => navigate("/charities")}
          className="flex items-center gap-2 text-xs text-muted-green hover:text-gold mb-8 uppercase tracking-wider"
        >
          <ArrowLeft size={14} /> All Charities
        </button>

        <div className="card-glass rounded-2xl overflow-hidden mb-8">
          <div
            className="h-56 flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #0B2F28, #163d30)" }}
          >
            <Heart size={56} className="text-gold opacity-40" />
          </div>
          <div className="p-8">
            <div className="flex flex-wrap items-center gap-2 mb-4">
              {charity.featured && (
                <span
                  className="px-2 py-1 rounded text-xs font-bold uppercase tracking-wider"
                  style={{
                    background: "rgba(201,162,74,0.2)",
                    color: "var(--gold)",
                  }}
                >
                  ★ Featured
                </span>
              )}
              <span
                className="px-2 py-1 rounded text-xs font-medium uppercase tracking-wider"
                style={{
                  background: "rgba(255,255,255,0.05)",
                  color: "var(--text-secondary)",
                }}
              >
                {charity.category}
              </span>
            </div>
            <h1
              className="text-4xl font-black mb-4"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              {charity.name}
            </h1>
            <p className="text-muted-green leading-relaxed mb-6">
              {charity.description}
            </p>
            <div className="flex gap-3 flex-wrap">
              <button
                type="button"
                onClick={() => navigate("/signup")}
                className="btn-gold text-xs px-6 py-2.5"
              >
                Support This Charity
              </button>
              {charity.websiteUrl !== "#" && (
                <a
                  href={charity.websiteUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-light text-xs px-6 py-2.5 flex items-center gap-1"
                >
                  Visit Website <ExternalLink size={12} />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Events */}
        {charity.events.length > 0 && (
          <div>
            <h2
              className="text-2xl font-black mb-4"
              style={{ fontFamily: "Playfair Display, serif" }}
            >
              Upcoming Events
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {charity.events.map((event) => (
                <div key={event.name} className="card-glass rounded-xl p-5">
                  <div className="flex items-start gap-3">
                    <div
                      className="w-9 h-9 rounded-full flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(201,162,74,0.15)" }}
                    >
                      <Calendar size={16} className="text-gold" />
                    </div>
                    <div>
                      <h4 className="font-bold text-white mb-1">
                        {event.name}
                      </h4>
                      <p className="text-xs text-gold mb-2">
                        {new Date(event.date).toLocaleDateString("en-GB", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </p>
                      <p className="text-xs text-muted-green">
                        {event.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
