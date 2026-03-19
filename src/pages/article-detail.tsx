import { useLocation, useParams } from "wouter";
import { Clock, User, Tag, ArrowLeft, Calendar, Stethoscope } from "lucide-react";
import { ARTICLES } from "@/data/articles";

export default function ArticleDetail() {
  const { slug } = useParams<{ slug: string }>();
  const [, setLocation] = useLocation();

  const article = ARTICLES.find((a) => a.slug === slug);
  const related = ARTICLES.filter((a) => a.slug !== slug).slice(0, 3);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center" style={{ background: "#f0faf5" }}>
        <h2 className="text-2xl font-bold mb-4" style={{ color: "#111827" }}>Article not found</h2>
        <button onClick={() => setLocation("/articles")}
          className="px-6 py-2 rounded-xl text-white font-semibold" style={{ background: "#16a34a" }}>
          Back to Articles
        </button>
      </div>
    );
  }

  return (
    <div style={{ background: "#f0faf5", minHeight: "100vh" }}>
      {/* Hero image */}
      <div className="relative h-72 md:h-96 overflow-hidden">
        <img src={article.img} alt={article.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(to top, rgba(0,0,0,0.7) 0%, rgba(0,0,0,0.1) 60%)" }} />
        <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 max-w-4xl mx-auto">
          <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-3 text-white"
            style={{ background: article.categoryColor }}>
            {article.category}
          </span>
          <h1 className="text-2xl md:text-4xl font-bold text-white leading-tight">{article.title}</h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-10">
        {/* Back button */}
        <button
          onClick={() => setLocation("/articles")}
          className="flex items-center gap-2 text-sm font-medium mb-8 hover:opacity-70 transition-opacity"
          style={{ color: "#16a34a" }}
        >
          <ArrowLeft className="w-4 h-4" /> Back to all articles
        </button>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Main content */}
          <div className="md:col-span-2">
            {/* Meta */}
            <div className="flex flex-wrap gap-4 mb-8 text-sm" style={{ color: "#6b7280" }}>
              <span className="flex items-center gap-1.5"><User className="w-4 h-4" /> {article.author}</span>
              <span className="flex items-center gap-1.5"><Calendar className="w-4 h-4" /> {article.publishedDate}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {article.readTime}</span>
            </div>

            {/* Excerpt */}
            <p className="text-lg font-medium leading-relaxed mb-8 pb-8 border-b"
              style={{ color: "#374151", borderColor: "#d1fae5" }}>
              {article.excerpt}
            </p>

            {/* Body */}
            <div className="space-y-6">
              {article.content.map((section, i) => (
                <div key={i}>
                  {section.heading && (
                    <h2 className="text-xl font-bold mb-2" style={{ color: "#111827" }}>{section.heading}</h2>
                  )}
                  <p className="leading-relaxed text-base" style={{ color: "#374151" }}>{section.body}</p>
                </div>
              ))}
            </div>

            {/* Tags */}
            <div className="mt-10 pt-6 border-t flex flex-wrap gap-2" style={{ borderColor: "#d1fae5" }}>
              {article.tags.map((tag) => (
                <span key={tag}
                  className="text-xs px-3 py-1 rounded-full font-medium"
                  style={{ background: "#d1fae5", color: "#16a34a" }}>
                  <Tag className="w-3 h-3 inline mr-1" />{tag}
                </span>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Author card */}
            <div className="bg-white rounded-2xl p-5 border shadow-sm" style={{ border: "1px solid #d1fae5" }}>
              <div className="w-12 h-12 rounded-full flex items-center justify-center mb-3"
                style={{ background: "#d1fae5" }}>
                <Stethoscope className="w-6 h-6" style={{ color: "#16a34a" }} />
              </div>
              <p className="font-semibold text-sm mb-0.5" style={{ color: "#111827" }}>{article.author}</p>
              <p className="text-xs mb-4" style={{ color: "#6b7280" }}>{article.authorTitle}</p>
              <button
                onClick={() => setLocation("/doctors")}
                className="w-full py-2 rounded-xl text-xs font-semibold text-white"
                style={{ background: "#16a34a" }}
              >
                Book a Consultation
              </button>
            </div>

            {/* Related articles */}
            <div className="bg-white rounded-2xl p-5 border shadow-sm" style={{ border: "1px solid #d1fae5" }}>
              <h3 className="font-semibold text-sm mb-4" style={{ color: "#111827" }}>More Articles</h3>
              <div className="space-y-4">
                {related.map((rel) => (
                  <button
                    key={rel.slug}
                    onClick={() => setLocation(`/articles/${rel.slug}`)}
                    className="flex gap-3 text-left w-full group"
                  >
                    <img src={rel.img} alt={rel.title}
                      className="w-14 h-14 rounded-xl object-cover flex-shrink-0" />
                    <div>
                      <p className="text-xs font-medium leading-snug group-hover:text-green-600 transition-colors"
                        style={{ color: "#111827" }}>{rel.title}</p>
                      <p className="text-xs mt-1" style={{ color: "#9ca3af" }}>{rel.readTime}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
