import { useLocation } from "wouter";
import { Clock, User, ArrowRight } from "lucide-react";
import { ARTICLES } from "@/data/articles";

export default function Articles() {
  const [, setLocation] = useLocation();
  const featured = ARTICLES[0];
  const rest = ARTICLES.slice(1);

  return (
    <div style={{ background: "#f0faf5", minHeight: "100vh" }}>
      {/* Header */}
      <div className="py-12 px-4 text-center" style={{ background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)" }}>
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
          style={{ background: "#d1fae5", color: "#16a34a" }}>
          Health Library
        </span>
        <h1 className="text-4xl font-bold mb-3" style={{ color: "#111827" }}>
          Articles from <span style={{ color: "#16a34a" }}>Health Experts</span>
        </h1>
        <p className="text-lg max-w-xl mx-auto" style={{ color: "#6b7280" }}>
          Evidence-based health articles written by verified doctors and specialists.
        </p>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-12">
        {/* Featured article */}
        <button
          onClick={() => setLocation(`/articles/${featured.slug}`)}
          className="w-full mb-12 bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all text-left border"
          style={{ border: "1px solid #d1fae5" }}
        >
          <div className="grid md:grid-cols-2">
            <div className="h-64 md:h-auto overflow-hidden">
              <img src={featured.img} alt={featured.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
            </div>
            <div className="p-8 flex flex-col justify-center">
              <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4 w-fit text-white"
                style={{ background: featured.categoryColor }}>
                {featured.category}
              </span>
              <h2 className="text-2xl font-bold mb-3 leading-snug" style={{ color: "#111827" }}>{featured.title}</h2>
              <p className="text-sm mb-5 leading-relaxed" style={{ color: "#6b7280" }}>{featured.excerpt}</p>
              <div className="flex items-center gap-4 text-xs mb-5" style={{ color: "#9ca3af" }}>
                <span className="flex items-center gap-1"><User className="w-3 h-3" /> {featured.author}</span>
                <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {featured.readTime}</span>
              </div>
              <span className="flex items-center gap-1 text-sm font-semibold" style={{ color: "#16a34a" }}>
                Read article <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </div>
        </button>

        {/* Rest of articles */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {rest.map((art) => (
            <button
              key={art.slug}
              onClick={() => setLocation(`/articles/${art.slug}`)}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all text-left border"
              style={{ border: "1px solid #d1fae5" }}
            >
              <div className="relative h-44 overflow-hidden">
                <img src={art.img} alt={art.title} className="w-full h-full object-cover hover:scale-105 transition-transform duration-500" />
                <span className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full text-white"
                  style={{ background: art.categoryColor }}>
                  {art.category}
                </span>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-sm leading-snug mb-2" style={{ color: "#111827" }}>{art.title}</h3>
                <p className="text-xs leading-relaxed mb-4" style={{ color: "#6b7280" }}>{art.excerpt}</p>
                <div className="flex items-center justify-between text-xs" style={{ color: "#9ca3af" }}>
                  <span className="flex items-center gap-1"><User className="w-3 h-3" /> {art.author}</span>
                  <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {art.readTime}</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
