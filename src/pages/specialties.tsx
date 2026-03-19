import { useLocation } from "wouter";
import {
  Brain, Heart, Bone, Eye, Ear, Baby, Stethoscope,
  Activity, Microscope, Flower2, Wind, Zap
} from "lucide-react";

const SPECIALTIES = [
  { name: "General Physician", icon: Stethoscope, desc: "Primary care for common illnesses, fever, and general health check-ups.", color: "#10b981" },
  { name: "Cardiologist", icon: Heart, desc: "Heart conditions, blood pressure, chest pain, and cardiovascular care.", color: "#ef4444" },
  { name: "Dermatologist", icon: Zap, desc: "Skin rashes, acne, hair loss, nail problems, and cosmetic concerns.", color: "#f59e0b" },
  { name: "Neurologist", icon: Brain, desc: "Headaches, migraines, seizures, memory issues, and nerve conditions.", color: "#8b5cf6" },
  { name: "Orthopedist", icon: Bone, desc: "Joint pain, back pain, fractures, sports injuries, and bone health.", color: "#3b82f6" },
  { name: "Gynecologist", icon: Flower2, desc: "Women's health, pregnancy, menstrual issues, PCOD, and fertility.", color: "#ec4899" },
  { name: "Pediatrician", icon: Baby, desc: "Child health, vaccinations, growth, and development concerns.", color: "#06b6d4" },
  { name: "Psychiatrist", icon: Activity, desc: "Anxiety, depression, stress, sleep disorders, and mental wellness.", color: "#6366f1" },
  { name: "Ophthalmologist", icon: Eye, desc: "Eye conditions, vision problems, eye infections, and surgeries.", color: "#14b8a6" },
  { name: "ENT Specialist", icon: Ear, desc: "Ear pain, sinusitis, throat issues, hearing loss, and nasal conditions.", color: "#f97316" },
  { name: "Gastroenterologist", icon: Microscope, desc: "Stomach pain, acidity, bloating, digestion, and gut health.", color: "#84cc16" },
  { name: "Endocrinologist", icon: Wind, desc: "Diabetes, thyroid disorders, hormonal imbalances, and metabolism.", color: "#a855f7" },
];

export default function Specialties() {
  const [, setLocation] = useLocation();

  return (
    <div style={{ background: "#f0faf5", minHeight: "100vh" }}>
      {/* Header */}
      <div className="py-12 px-4 text-center" style={{ background: "linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)" }}>
        <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold mb-4"
          style={{ background: "#d1fae5", color: "#16a34a" }}>
          All Specialties
        </span>
        <h1 className="text-4xl font-bold mb-3" style={{ color: "#111827" }}>
          Find the Right <span style={{ color: "#16a34a" }}>Specialist</span>
        </h1>
        <p className="text-lg max-w-xl mx-auto" style={{ color: "#6b7280" }}>
          Choose a specialty to browse verified doctors available in your city.
        </p>
      </div>

      {/* Grid */}
      <div className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {SPECIALTIES.map((spec) => {
            const Icon = spec.icon;
            return (
              <button
                key={spec.name}
                onClick={() => setLocation(`/doctors?specialty=${encodeURIComponent(spec.name)}`)}
                className="bg-white rounded-2xl p-6 text-left shadow-sm hover:shadow-md transition-all hover:-translate-y-1 border"
                style={{ border: "1px solid #d1fae5" }}
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-4"
                  style={{ background: `${spec.color}15` }}>
                  <Icon className="w-6 h-6" style={{ color: spec.color }} />
                </div>
                <h3 className="font-semibold text-base mb-1" style={{ color: "#111827" }}>{spec.name}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "#6b7280" }}>{spec.desc}</p>
                <span className="inline-block mt-3 text-xs font-semibold" style={{ color: "#16a34a" }}>
                  Find doctors →
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
