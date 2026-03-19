import { useLocation } from "wouter";
import { FlaskConical, Home, Clock, Shield, ChevronRight, TestTube, Microscope, Activity, Heart } from "lucide-react";

const TEST_CATEGORIES = [
  {
    icon: Activity,
    name: "Complete Blood Count (CBC)",
    desc: "Checks overall health and detects disorders like anemia, infection, and more.",
    price: "₹299",
    time: "Same day",
    color: "#ef4444",
  },
  {
    icon: Heart,
    name: "Lipid Profile",
    desc: "Measures cholesterol and triglyceride levels to assess heart health risk.",
    price: "₹499",
    time: "Same day",
    color: "#f59e0b",
  },
  {
    icon: Microscope,
    name: "Blood Sugar (Fasting & PP)",
    desc: "Screens and monitors diabetes and blood glucose levels.",
    price: "₹199",
    time: "Same day",
    color: "#8b5cf6",
  },
  {
    icon: TestTube,
    name: "Thyroid Profile (T3, T4, TSH)",
    desc: "Evaluates thyroid function for metabolism and hormonal balance.",
    price: "₹599",
    time: "Next day",
    color: "#06b6d4",
  },
  {
    icon: FlaskConical,
    name: "Liver Function Test (LFT)",
    desc: "Checks liver health and detects hepatitis, fatty liver, and more.",
    price: "₹699",
    time: "Same day",
    color: "#16a34a",
  },
  {
    icon: Activity,
    name: "Kidney Function Test (KFT)",
    desc: "Evaluates kidney health and detects renal disorders early.",
    price: "₹599",
    time: "Same day",
    color: "#3b82f6",
  },
];

const FEATURES = [
  { icon: Home, title: "Home Sample Collection", desc: "A certified phlebotomist visits your home at your chosen time." },
  { icon: Clock, title: "Fast Turnaround", desc: "Most results available within 24 hours, directly on the app." },
  { icon: Shield, title: "NABL Accredited Labs", desc: "All tests processed in certified, quality-assured laboratories." },
];

export default function LabTests() {
  const [, setLocation] = useLocation();

  return (
    <div style={{ background: "#f0faf5", minHeight: "100vh" }}>
      {/* Header */}
      <div className="py-14 px-4 text-center" style={{ background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)" }}>
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
          style={{ background: "#d1fae5", color: "#16a34a" }}>
          Diagnostic Tests
        </span>
        <h1 className="text-4xl font-bold mb-3" style={{ color: "#111827" }}>
          Lab Tests at <span style={{ color: "#16a34a" }}>Your Doorstep</span>
        </h1>
        <p className="text-lg max-w-xl mx-auto mb-8" style={{ color: "#6b7280" }}>
          Order from 500+ diagnostic tests online. Home collection, fast results, NABL-certified labs.
        </p>
        <button
          onClick={() => setLocation("/chatbot")}
          className="px-8 py-3 rounded-xl text-white font-semibold shadow-lg transition-opacity hover:opacity-90"
          style={{ background: "#16a34a" }}
        >
          Let AI recommend the right test →
        </button>
      </div>

      {/* Why choose us */}
      <div className="max-w-5xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-14">
          {FEATURES.map((f) => {
            const Icon = f.icon;
            return (
              <div key={f.title} className="bg-white rounded-2xl p-6 shadow-sm border" style={{ border: "1px solid #d1fae5" }}>
                <div className="w-10 h-10 rounded-xl flex items-center justify-center mb-3" style={{ background: "#d1fae5" }}>
                  <Icon className="w-5 h-5" style={{ color: "#16a34a" }} />
                </div>
                <h3 className="font-semibold mb-1" style={{ color: "#111827" }}>{f.title}</h3>
                <p className="text-sm" style={{ color: "#6b7280" }}>{f.desc}</p>
              </div>
            );
          })}
        </div>

        {/* Popular Tests */}
        <h2 className="text-2xl font-bold mb-6" style={{ color: "#111827" }}>Popular Tests</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TEST_CATEGORIES.map((test) => {
            const Icon = test.icon;
            return (
              <div key={test.name} className="bg-white rounded-2xl p-5 shadow-sm border hover:shadow-md transition-shadow"
                style={{ border: "1px solid #d1fae5" }}>
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ background: `${test.color}15` }}>
                    <Icon className="w-5 h-5" style={{ color: test.color }} />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-sm mb-1" style={{ color: "#111827" }}>{test.name}</h3>
                    <p className="text-xs leading-relaxed mb-3" style={{ color: "#6b7280" }}>{test.desc}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="font-bold text-sm" style={{ color: "#111827" }}>{test.price}</span>
                        <span className="text-xs ml-2" style={{ color: "#9ca3af" }}>· {test.time}</span>
                      </div>
                      <button
                        onClick={() => setLocation("/chatbot")}
                        className="text-xs font-semibold px-3 py-1.5 rounded-lg text-white"
                        style={{ background: "#16a34a" }}
                      >
                        Book
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Coming soon note */}
        <div className="mt-10 text-center py-8 rounded-2xl" style={{ background: "#f0fdf4", border: "1px dashed #86efac" }}>
          <p className="text-sm font-medium" style={{ color: "#16a34a" }}>
            Online booking coming soon — use the AI triage chat to get test recommendations from a doctor first.
          </p>
          <button
            onClick={() => setLocation("/chatbot")}
            className="mt-3 inline-flex items-center gap-1 text-sm font-semibold"
            style={{ color: "#14532d" }}
          >
            Talk to AI Assistant <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
