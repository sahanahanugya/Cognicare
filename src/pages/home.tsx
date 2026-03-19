import { useState, useRef } from "react";
import { useLocation } from "wouter";
import {
  Search, Bot, Video, FlaskConical, Scissors,
  ArrowRight, Star, CheckCircle2, XCircle,
  Mail, Phone, MapPin, Clock, ChevronRight,
  Leaf, ActivitySquare, Stethoscope, Heart, Brain, User
} from "lucide-react";
import { ARTICLES } from "@/data/articles";

export default function Home() {
  const [, setLocation] = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [contactForm, setContactForm] = useState({ name: "", email: "", phone: "", message: "" });
  const [contactSent, setContactSent] = useState(false);
  const contactRef = useRef<HTMLDivElement>(null);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLocation(searchQuery.trim() ? `/doctors?search=${encodeURIComponent(searchQuery)}` : "/doctors");
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setContactSent(true);
    setContactForm({ name: "", email: "", phone: "", message: "" });
  };

  const scrollToContact = () => {
    contactRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  const services = [
    {
      icon: <Bot className="w-6 h-6" />,
      title: "Start AI Triage",
      description: "Describe symptoms and get instant AI-powered health guidance and specialist recommendations.",
      img: "https://images.unsplash.com/photo-1666214280391-8ff5bd3c0bf0?w=400&q=80",
      action: () => setLocation("/chatbot"),
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: "Consult a Doctor",
      description: "Browse and book appointments with verified specialists in your city.",
      img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&q=80",
      action: () => setLocation("/doctors"),
    },
    {
      icon: <FlaskConical className="w-6 h-6" />,
      title: "Lab Tests",
      description: "Order diagnostic lab tests online with home collection and fast results.",
      img: "https://images.unsplash.com/photo-1579154204601-01588f351e67?w=400&q=80",
      action: () => setLocation("/lab-tests"),
    },
    {
      icon: <Scissors className="w-6 h-6" />,
      title: "Browse Specialties",
      description: "Explore all medical specialties and find the right type of doctor for your needs.",
      img: "https://images.unsplash.com/photo-1551601651-2a8555f1a136?w=400&q=80",
      action: () => setLocation("/specialties"),
    },
  ];

  const howItWorks = [
    { step: "01", icon: <Stethoscope className="w-6 h-6" />, title: "Describe Symptoms", desc: "Tell our AI about how you're feeling in plain language." },
    { step: "02", icon: <Bot className="w-6 h-6" />, title: "AI Triage", desc: "Our AI analyzes your symptoms and assesses urgency instantly." },
    { step: "03", icon: <Search className="w-6 h-6" />, title: "Find Specialist", desc: "Get matched with the right doctor for your condition." },
    { step: "04", icon: <Heart className="w-6 h-6" />, title: "Follow-up & Care", desc: "Schedule appointments and track your health progress." },
  ];

  const specialties = [
    { name: "Dentist", img: "https://images.unsplash.com/photo-1609840114035-3c981b782dfe?w=300&q=80" },
    { name: "Gynecologist", img: "https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=300&q=80" },
    { name: "Pediatrician", img: "https://images.unsplash.com/photo-1607990281513-2c110a25bd8c?w=300&q=80" },
    { name: "Dietitian", img: "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=300&q=80" },
    { name: "Physiotherapist", img: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=300&q=80" },
    { name: "General Physician", img: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=300&q=80" },
  ];

  const stats = [
    { value: "10,000+", label: "Symptom Assessments" },
    { value: "92%", label: "Confidence Rate" },
    { value: "HIPAA", label: "Aligned Processes" },
    { value: "4.9/5", label: "Average Rating" },
  ];

  const testimonials = [
    {
      name: "Ananya Sharma",
      city: "Mumbai, Maharashtra",
      rating: 5,
      text: "The AI triage understood my symptoms immediately and recommended exactly the right specialist. Booking was seamless!",
      img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=100&q=80",
    },
    {
      name: "Rahul Verma",
      city: "Bengaluru, Karnataka",
      rating: 5,
      text: "I was skeptical at first, but this platform connected me with the best cardiologist in my city within minutes.",
      img: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=100&q=80",
    },
    {
      name: "Priya Patel",
      city: "Ahmedabad, Gujarat",
      rating: 5,
      text: "As a busy mom, this has been a lifesaver. My kids get expert pediatric advice without long waiting room times.",
      img: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=100&q=80",
    },
  ];

  const articles = ARTICLES.slice(0, 3);

  const pricingFeatures = [
    "Basic triage assessment",
    "Follow-up within 7 days",
    "Reports & health history",
    "AI-powered guidance",
    "Specialist recommendations",
    "24/7 availability",
  ];

  return (
    <div className="flex flex-col" style={{ background: "#f0faf5" }}>

      {/* ─── HERO ─────────────────────────────────────────────────────────── */}
      <section className="relative overflow-hidden pt-16 pb-24">
        {/* Background image overlay (right side) */}
        <div className="absolute inset-0 pointer-events-none">
          <img
            src="https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=1200&q=60"
            alt=""
            className="absolute right-0 top-0 h-full w-1/2 object-cover opacity-10"
          />
          <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, #f0faf5 55%, transparent 100%)" }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-sm font-medium mb-8 border"
                style={{ background: "#dcfce7", color: "#16a34a", borderColor: "#bbf7d0" }}>
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full opacity-75" style={{ background: "#16a34a" }} />
                  <span className="relative inline-flex rounded-full h-2 w-2" style={{ background: "#16a34a" }} />
                </span>
                Connect within 60 seconds
              </div>

              <h1 className="text-5xl md:text-6xl font-bold tracking-tight leading-[1.1] mb-6" style={{ color: "#111827" }}>
                Your Health,{" "}
                <span style={{ color: "#16a34a" }}>Understood</span>
              </h1>

              <p className="text-lg mb-8 leading-relaxed max-w-xl" style={{ color: "#4b5563" }}>
                Get instant AI-powered symptom triage, connect with verified doctors, and access quality healthcare from the comfort of your home.
              </p>

              {/* Search bar */}
              <form onSubmit={handleSearch} className="mb-6">
                <div className="flex gap-2 p-2 rounded-2xl shadow-md" style={{ background: "white", border: "1px solid #d1fae5" }}>
                  <div className="relative flex-1">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: "#9ca3af" }} />
                    <input
                      type="text"
                      placeholder="Search doctors, hospitals, symptoms..."
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      className="w-full pl-10 pr-4 py-3 text-base outline-none bg-transparent"
                      style={{ color: "#111827" }}
                    />
                  </div>
                  <button
                    type="submit"
                    className="px-8 py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90"
                    style={{ background: "#16a34a" }}
                  >
                    Search
                  </button>
                </div>
              </form>

              {/* CTA Buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setLocation("/chatbot")}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90 shadow-lg"
                  style={{ background: "#16a34a", boxShadow: "0 4px 14px rgba(22,163,74,0.35)" }}
                >
                  <Bot className="w-5 h-5" />
                  Start AI Triage
                </button>
                <button
                  onClick={() => setLocation("/doctors")}
                  className="flex items-center gap-2 px-6 py-3 rounded-xl font-semibold transition-all hover:shadow-md"
                  style={{ border: "2px solid #16a34a", color: "#16a34a", background: "transparent" }}
                >
                  Find Doctors
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Right: Hero image card */}
            <div className="hidden lg:flex justify-center">
              <div className="relative">
                <div className="w-[420px] h-[480px] rounded-[2rem] overflow-hidden shadow-2xl">
                  <img
                    src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=80"
                    alt="Doctor consultation"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating badge */}
                <div className="absolute -bottom-4 -left-6 bg-white rounded-2xl shadow-xl p-4 flex items-center gap-3 border border-green-100">
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "#dcfce7" }}>
                    <ActivitySquare className="w-6 h-6" style={{ color: "#16a34a" }} />
                  </div>
                  <div>
                    <p className="font-bold text-sm" style={{ color: "#111827" }}>AI-Powered</p>
                    <p className="text-xs" style={{ color: "#6b7280" }}>Verified Specialists</p>
                  </div>
                </div>
                {/* Stats badge */}
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-3 border border-green-100">
                  <div className="flex items-center gap-2">
                    <div className="flex -space-x-2">
                      {["photo-1580489944761-15a19d654956", "photo-1570295999919-56ceb5ecca61", "photo-1508214751196-bcfd4ca60f91"].map((id) => (
                        <img key={id} src={`https://images.unsplash.com/${id}?w=40&q=80`} className="w-8 h-8 rounded-full border-2 border-white object-cover" alt="" />
                      ))}
                    </div>
                    <div>
                      <p className="font-bold text-xs" style={{ color: "#111827" }}>10K+</p>
                      <p className="text-xs" style={{ color: "#6b7280" }}>Patients</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SERVICES GRID ──────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#111827" }}>
              Our Services
            </h2>
            <p style={{ color: "#6b7280" }}>Comprehensive healthcare solutions at your fingertips</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((svc) => (
              <div
                key={svc.title}
                onClick={svc.action}
                className="group cursor-pointer rounded-2xl overflow-hidden border transition-all hover:shadow-xl hover:-translate-y-1"
                style={{ background: "white", border: "1px solid #e5e7eb" }}
              >
                <div className="relative h-40 overflow-hidden">
                  <img src={svc.img} alt={svc.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 opacity-40" style={{ background: "linear-gradient(to top, #14532d, transparent)" }} />
                  <div className="absolute top-3 right-3 w-10 h-10 rounded-xl flex items-center justify-center text-white"
                    style={{ background: "#16a34a" }}>
                    {svc.icon}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold mb-1.5 text-sm" style={{ color: "#111827" }}>{svc.title}</h3>
                  <p className="text-xs leading-relaxed" style={{ color: "#6b7280" }}>{svc.description}</p>
                  <div className="flex items-center gap-1 mt-3 text-xs font-medium" style={{ color: "#16a34a" }}>
                    Learn more <ArrowRight className="w-3 h-3" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HOW IT WORKS ──────────────────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#f0faf5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#111827" }}>How It Works</h2>
            <p style={{ color: "#6b7280" }}>Get the right care in four simple steps</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {howItWorks.map((step, i) => (
              <div key={step.title} className="relative text-center">
                {i < howItWorks.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[60%] w-[40%] h-px" style={{ borderTop: "2px dashed #bbf7d0" }} />
                )}
                <div className="relative inline-flex mb-4">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center shadow-md"
                    style={{ background: "#16a34a", color: "white" }}>
                    {step.icon}
                  </div>
                  <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center border-2 border-white"
                    style={{ background: "#14532d", color: "white" }}>
                    {i + 1}
                  </span>
                </div>
                <h3 className="font-bold mb-2" style={{ color: "#111827" }}>{step.title}</h3>
                <p className="text-sm leading-relaxed" style={{ color: "#6b7280" }}>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── SPECIALTIES ─────────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <p className="text-sm font-semibold uppercase tracking-widest mb-2" style={{ color: "#16a34a" }}>
              Book an appointment for an in-clinic consultation
            </p>
            <div className="flex justify-between items-end">
              <h2 className="text-3xl md:text-4xl font-bold" style={{ color: "#111827" }}>
                Find experienced doctors<br /> across all specialties
              </h2>
              <button
                onClick={() => setLocation("/doctors")}
                className="hidden sm:flex items-center gap-2 text-sm font-medium transition-colors hover:opacity-80"
                style={{ color: "#16a34a" }}
              >
                See all <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {specialties.map((spec) => (
              <div
                key={spec.name}
                onClick={() => setLocation(`/doctors?specialty=${encodeURIComponent(spec.name)}`)}
                className="group cursor-pointer rounded-2xl overflow-hidden border transition-all hover:shadow-lg hover:-translate-y-1"
                style={{ border: "1px solid #e5e7eb" }}
              >
                <div className="h-32 overflow-hidden">
                  <img src={spec.img} alt={spec.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <div className="p-3 text-center">
                  <p className="text-xs font-semibold" style={{ color: "#111827" }}>{spec.name}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── STATS BAR ────────────────────────────────────────────────────── */}
      <section style={{ background: "#14532d" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center">
                <p className="text-3xl md:text-4xl font-bold mb-1 text-white">{stat.value}</p>
                <p className="text-sm font-medium" style={{ color: "#86efac" }}>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#f0faf5" }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#111827" }}>Trusted by thousands</h2>
            <p style={{ color: "#6b7280" }}>Real stories from patients who found better healthcare through Cognicare</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t) => (
              <div key={t.name} className="bg-white rounded-2xl p-6 border shadow-sm" style={{ border: "1px solid #e5e7eb" }}>
                <div className="flex gap-0.5 mb-4">
                  {Array.from({ length: t.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" style={{ color: "#facc15" }} />
                  ))}
                </div>
                <p className="text-sm leading-relaxed mb-6" style={{ color: "#374151" }}>"{t.text}"</p>
                <div className="flex items-center gap-3">
                  <img src={t.img} alt={t.name} className="w-10 h-10 rounded-full object-cover border-2 border-green-100" />
                  <div>
                    <p className="font-semibold text-sm" style={{ color: "#111827" }}>{t.name}</p>
                    <p className="text-xs" style={{ color: "#9ca3af" }}>{t.city}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── HEALTH ARTICLES ──────────────────────────────────────────────── */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-3" style={{ color: "#111827" }}>
              Read top articles from health experts
            </h2>
            <p style={{ color: "#6b7280" }}>Health articles that keep you informed about good health practices</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.map((art) => (
              <button
                key={art.slug}
                onClick={() => setLocation(`/articles/${art.slug}`)}
                className="group text-left rounded-2xl overflow-hidden border transition-all hover:shadow-xl hover:-translate-y-1"
                style={{ border: "1px solid #e5e7eb" }}
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={art.img} alt={art.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <span
                    className="absolute top-3 left-3 text-xs font-semibold px-3 py-1 rounded-full text-white"
                    style={{ background: art.categoryColor }}
                  >
                    {art.category}
                  </span>
                </div>
                <div className="p-5 bg-white">
                  <h3 className="font-bold mb-2 leading-snug" style={{ color: "#111827" }}>{art.title}</h3>
                  <p className="text-xs mb-3 line-clamp-2 leading-relaxed" style={{ color: "#6b7280" }}>{art.excerpt}</p>
                  <div className="flex items-center justify-between text-xs" style={{ color: "#9ca3af" }}>
                    <span className="flex items-center gap-1"><User className="w-3 h-3" />{art.author}</span>
                    <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{art.readTime}</span>
                  </div>
                </div>
              </button>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => setLocation("/articles")}
              className="inline-flex items-center gap-2 px-7 py-3 rounded-xl font-semibold border-2 transition-all hover:shadow-md"
              style={{ borderColor: "#16a34a", color: "#16a34a" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.background = "#16a34a"; (e.currentTarget as HTMLElement).style.color = "white"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.background = "transparent"; (e.currentTarget as HTMLElement).style.color = "#16a34a"; }}
            >
              View all articles <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* ─── PRICING COMPARISON ──────────────────────────────────────────── */}
      <section className="py-20" style={{ background: "#f0faf5" }}>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#111827" }}>
              Fair Pricing That Puts Patients First
            </h2>
            <p style={{ color: "#6b7280" }}>Compare and see why thousands choose Cognicare</p>
          </div>

          <div className="bg-white rounded-3xl border overflow-hidden shadow-lg" style={{ border: "1px solid #d1fae5" }}>
            {/* Header row */}
            <div className="grid grid-cols-3 text-center py-5 px-6 border-b" style={{ background: "#f9fafb", borderColor: "#e5e7eb" }}>
              <div className="text-left font-semibold text-sm" style={{ color: "#374151" }}>Features</div>
              <div>
                <p className="font-bold text-sm" style={{ color: "#9ca3af" }}>Others</p>
              </div>
              <div className="relative">
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 text-xs font-bold text-white px-3 py-0.5 rounded-full"
                  style={{ background: "#16a34a" }}>Popular</span>
                <p className="font-bold text-sm mt-1" style={{ color: "#16a34a" }}>Cognicare</p>
              </div>
            </div>

            {pricingFeatures.map((feature, i) => (
              <div
                key={feature}
                className="grid grid-cols-3 text-center items-center py-4 px-6 border-b"
                style={{ borderColor: "#f3f4f6", background: i % 2 === 0 ? "white" : "#fafffe" }}
              >
                <div className="text-left text-sm font-medium" style={{ color: "#374151" }}>{feature}</div>
                <div className="flex justify-center">
                  <XCircle className="w-5 h-5" style={{ color: "#d1d5db" }} />
                </div>
                <div className="flex justify-center">
                  <CheckCircle2 className="w-5 h-5" style={{ color: "#16a34a" }} />
                </div>
              </div>
            ))}

            <div className="p-8 text-center">
              <p className="font-semibold mb-1" style={{ color: "#111827" }}>Start completely free</p>
              <p className="text-sm mb-5" style={{ color: "#6b7280" }}>No credit card required. No hidden fees.</p>
              <button
                onClick={() => setLocation("/chatbot")}
                className="px-8 py-3 rounded-xl font-semibold text-white transition-all hover:opacity-90 shadow-md"
                style={{ background: "#16a34a" }}
              >
                Start Free Triage
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─────────────────────────────────────────────────────── */}
      <section ref={contactRef} className="py-20 bg-white" id="contact">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14">
            <h2 className="text-3xl md:text-4xl font-bold mb-4" style={{ color: "#111827" }}>We're Here To Listen</h2>
            <p style={{ color: "#6b7280" }}>Have questions or feedback? Write to us and we'll get back within 24 hours.</p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <div>
              {contactSent ? (
                <div className="flex flex-col items-center justify-center h-full gap-4 py-16">
                  <div className="w-16 h-16 rounded-full flex items-center justify-center" style={{ background: "#dcfce7" }}>
                    <CheckCircle2 className="w-8 h-8" style={{ color: "#16a34a" }} />
                  </div>
                  <h3 className="text-xl font-bold" style={{ color: "#111827" }}>Message Sent!</h3>
                  <p className="text-center" style={{ color: "#6b7280" }}>Thanks for reaching out. We'll get back to you within 24 hours.</p>
                  <button
                    onClick={() => setContactSent(false)}
                    className="text-sm font-medium" style={{ color: "#16a34a" }}>Send another message</button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: "#374151" }}>Full Name</label>
                      <input
                        required
                        type="text"
                        placeholder="John Doe"
                        value={contactForm.name}
                        onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border outline-none transition-all text-sm"
                        style={{ border: "1px solid #d1d5db", background: "#f9fafb" }}
                        onFocus={(e) => (e.target.style.borderColor = "#16a34a")}
                        onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-1.5" style={{ color: "#374151" }}>Email Address</label>
                      <input
                        required
                        type="email"
                        placeholder="john@email.com"
                        value={contactForm.email}
                        onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl border outline-none transition-all text-sm"
                        style={{ border: "1px solid #d1d5db", background: "#f9fafb" }}
                        onFocus={(e) => (e.target.style.borderColor = "#16a34a")}
                        onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "#374151" }}>Phone Number</label>
                    <input
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      value={contactForm.phone}
                      onChange={(e) => setContactForm({ ...contactForm, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border outline-none transition-all text-sm"
                      style={{ border: "1px solid #d1d5db", background: "#f9fafb" }}
                      onFocus={(e) => (e.target.style.borderColor = "#16a34a")}
                      onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium mb-1.5" style={{ color: "#374151" }}>Message</label>
                    <textarea
                      required
                      rows={5}
                      placeholder="Tell us how we can help you..."
                      value={contactForm.message}
                      onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border outline-none transition-all text-sm resize-none"
                      style={{ border: "1px solid #d1d5db", background: "#f9fafb" }}
                      onFocus={(e) => (e.target.style.borderColor = "#16a34a")}
                      onBlur={(e) => (e.target.style.borderColor = "#d1d5db")}
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-xl font-semibold text-white transition-all hover:opacity-90 shadow-md"
                    style={{ background: "#16a34a" }}
                  >
                    Send Message
                  </button>
                </form>
              )}
            </div>

            {/* Contact info */}
            <div className="space-y-5">
              {[
                { icon: <Mail className="w-5 h-5" />, label: "Email Us", value: "hello@cognicare.com" },
                { icon: <Phone className="w-5 h-5" />, label: "Call Us", value: "+1 (555) 123-4567" },
                { icon: <MapPin className="w-5 h-5" />, label: "Visit Us", value: "123 Cognicare Street, Medical District, CA 90210" },
                { icon: <Clock className="w-5 h-5" />, label: "Response Time", value: "We reply within 24 hours, Monday – Friday" },
              ].map((item) => (
                <div key={item.label} className="flex gap-4 p-5 rounded-2xl border" style={{ background: "#f9fafb", border: "1px solid #e5e7eb" }}>
                  <div className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0" style={{ background: "#dcfce7", color: "#16a34a" }}>
                    {item.icon}
                  </div>
                  <div>
                    <p className="font-semibold text-sm mb-0.5" style={{ color: "#111827" }}>{item.label}</p>
                    <p className="text-sm" style={{ color: "#6b7280" }}>{item.value}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
