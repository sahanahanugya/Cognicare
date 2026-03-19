import { Stethoscope } from "lucide-react";
import { Link } from "wouter";

export function Footer() {
  return (
    <footer style={{ background: "#111827", color: "#d1d5db" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-12">

          {/* Brand col - spans 2 on md */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4 group">
              <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#16a34a" }}>
                <Stethoscope className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl text-white">Cognicare</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs mb-6" style={{ color: "#9ca3af" }}>
              Your comprehensive digital healthcare companion. AI-powered triage, verified specialists, and seamless appointment booking.
            </p>
            <p className="text-xs" style={{ color: "#6b7280" }}>
              © {new Date().getFullYear()} Cognicare Technologies. All rights reserved.
            </p>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-semibold text-sm mb-5 text-white">Services</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/doctors" className="transition-colors hover:text-green-400" style={{ color: "#9ca3af" }}>Find Doctors</Link></li>
              <li><Link href="/lab-tests" className="transition-colors hover:text-green-400" style={{ color: "#9ca3af" }}>Lab Tests</Link></li>
              <li><Link href="/chatbot" className="transition-colors hover:text-green-400" style={{ color: "#9ca3af" }}>AI Triage</Link></li>
            </ul>
          </div>

          {/* Specialties */}
          <div>
            <h4 className="font-semibold text-sm mb-5 text-white">Specialties</h4>
            <ul className="space-y-3 text-sm">
              <li><Link href="/specialties" className="transition-colors hover:text-green-400" style={{ color: "#9ca3af" }}>All Specialties</Link></li>
              <li><Link href="/doctors?specialty=Gynecologist" className="transition-colors hover:text-green-400" style={{ color: "#9ca3af" }}>Gynecologist</Link></li>
              <li><Link href="/doctors?specialty=Pediatrician" className="transition-colors hover:text-green-400" style={{ color: "#9ca3af" }}>Pediatrician</Link></li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-semibold text-sm mb-5 text-white">Resources</h4>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="transition-colors hover:text-green-400" style={{ color: "#9ca3af" }}>Health Articles</a></li>
              <li><Link href="/chatbot" className="transition-colors hover:text-green-400" style={{ color: "#9ca3af" }}>AI Triage</Link></li>
              <li><a href="#" className="transition-colors hover:text-green-400" style={{ color: "#9ca3af" }}>FAQs</a></li>
              <li><a href="#" className="transition-colors hover:text-green-400" style={{ color: "#9ca3af" }}>About Us</a></li>
              <li><a href="#" className="transition-colors hover:text-green-400" style={{ color: "#9ca3af" }}>Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t pt-6 flex flex-col sm:flex-row justify-between items-center gap-3"
          style={{ borderColor: "#1f2937" }}>
          <p className="text-xs" style={{ color: "#4b5563" }}>
            For medical emergencies, dial <span className="font-semibold text-red-400">911</span> immediately.
          </p>
          <div className="flex items-center gap-4 text-xs" style={{ color: "#4b5563" }}>
            <a href="#" className="hover:text-green-400 transition-colors">Terms</a>
            <a href="#" className="hover:text-green-400 transition-colors">Privacy</a>
            <a href="#" className="hover:text-green-400 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
