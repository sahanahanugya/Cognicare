import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/hooks/use-auth";
import { Stethoscope, Menu, X, User, Calendar, LogOut, ChevronDown } from "lucide-react";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function Navbar() {
  const { user, logout } = useAuth();
  const [location] = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  const navLinks = [
    { name: "Find Doctors", path: "/doctors" },
    { name: "Specialties", path: "/specialties" },
    { name: "Lab Tests", path: "/lab-tests" },
    { name: "Contact", path: "/#contact" },
  ];

  const isActive = (path: string) => location === path;

  return (
    <header className="sticky top-0 z-50 w-full border-b"
      style={{ background: "rgba(255,255,255,0.95)", backdropFilter: "blur(12px)", borderColor: "#d1fae5" }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{ background: "#16a34a" }}>
              <Stethoscope className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight" style={{ color: "#111827" }}>
              Cognicare
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.path}
                className="text-sm font-medium transition-colors"
                style={{ color: isActive(link.path) ? "#16a34a" : "#4b5563" }}
                onMouseEnter={(e) => ((e.target as HTMLElement).style.color = "#16a34a")}
                onMouseLeave={(e) => ((e.target as HTMLElement).style.color = isActive(link.path) ? "#16a34a" : "#4b5563")}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Desktop Auth */}
          <div className="hidden md:flex items-center gap-3">
            {user ? (
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <button className="flex items-center gap-2 px-3 py-2 rounded-xl border transition-all hover:shadow-sm"
                    style={{ border: "1px solid #d1fae5", background: "#f0fdf4" }}>
                    <div className="w-7 h-7 rounded-full flex items-center justify-center text-white text-xs font-bold"
                      style={{ background: "#16a34a" }}>
                      {user.firstName[0]}{user.lastName[0]}
                    </div>
                    <span className="text-sm font-medium" style={{ color: "#111827" }}>{user.firstName}</span>
                    <ChevronDown className="w-4 h-4" style={{ color: "#6b7280" }} />
                  </button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-56 rounded-xl p-2">
                  <div className="px-2 py-2 mb-2">
                    <p className="text-sm font-medium">{user.firstName} {user.lastName}</p>
                    <p className="text-xs text-muted-foreground">{user.email}</p>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                    <Link href="/dashboard" className="flex w-full items-center">
                      <Calendar className="mr-2 h-4 w-4 text-muted-foreground" />
                      My Appointments
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem asChild className="cursor-pointer rounded-lg">
                    <Link href="/profile" className="flex w-full items-center">
                      <User className="mr-2 h-4 w-4 text-muted-foreground" />
                      Profile Settings
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem
                    className="cursor-pointer text-destructive focus:text-destructive rounded-lg"
                    onClick={() => logout()}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Log out
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link href="/login">
                  <button className="text-sm font-medium px-4 py-2 rounded-xl transition-all hover:opacity-80"
                    style={{ color: "#374151" }}>
                    Log in
                  </button>
                </Link>
                <Link href="/register">
                  <button className="text-sm font-semibold px-5 py-2 rounded-xl text-white transition-all hover:opacity-90 shadow-md"
                    style={{ background: "#16a34a", boxShadow: "0 2px 8px rgba(22,163,74,0.3)" }}>
                    Sign up
                  </button>
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg"
            style={{ color: "#374151" }}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <div className="md:hidden border-t px-4 py-5 space-y-4" style={{ background: "white", borderColor: "#d1fae5" }}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className="block text-base font-medium py-2"
              style={{ color: "#374151" }}
              onClick={() => setMobileOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-4 border-t flex flex-col gap-3" style={{ borderColor: "#e5e7eb" }}>
            {user ? (
              <>
                <Link href="/dashboard" onClick={() => setMobileOpen(false)}>
                  <button className="w-full text-left py-2.5 px-4 rounded-xl border text-sm font-medium"
                    style={{ border: "1px solid #e5e7eb", color: "#374151" }}>
                    My Appointments
                  </button>
                </Link>
                <button
                  onClick={() => { logout(); setMobileOpen(false); }}
                  className="w-full py-2.5 px-4 rounded-xl text-sm font-medium text-white"
                  style={{ background: "#dc2626" }}
                >
                  Log out
                </button>
              </>
            ) : (
              <>
                <Link href="/login" onClick={() => setMobileOpen(false)}>
                  <button className="w-full py-2.5 rounded-xl border text-sm font-medium"
                    style={{ border: "1px solid #e5e7eb", color: "#374151" }}>
                    Log in
                  </button>
                </Link>
                <Link href="/register" onClick={() => setMobileOpen(false)}>
                  <button className="w-full py-2.5 rounded-xl text-sm font-semibold text-white"
                    style={{ background: "#16a34a" }}>
                    Sign up
                  </button>
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
