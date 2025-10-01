import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="w-full bg-white shadow-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center text-white font-bold">P</div>
              <span className="font-semibold text-slate-900">Positivus</span>
            </Link>
          </div>

          <nav className="hidden md:flex items-center space-x-6 text-sm text-slate-700">
            <a href="/" className="hover:text-slate-900">Home</a>
            <a href="/#services" className="hover:text-slate-900">Services</a>
            <a href="/#working" className="hover:text-slate-900">Working</a>
            <a href="/#testimonials" className="hover:text-slate-900">Testimonials</a>
          </nav>

          <div className="hidden md:flex items-center gap-3">
            <Link to="#contact" className="px-4 py-1.5 rounded-md border border-slate-200 text-sm">Request a quote</Link>
          </div>

          <div className="md:hidden">
            <button
              aria-label="Toggle menu"
              onClick={() => setOpen((s) => !s)}
              className="p-2 rounded-md border border-slate-200"
            >
              <svg className="w-5 h-5 text-slate-700" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={open ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"} />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white border-t border-slate-100 rounded-b-lg shadow-sm mt-2 overflow-hidden">
              <div className="px-4 pt-2 pb-6 space-y-3">
                <a href="/"  className="block text-slate-700">Home</a>
                <a href="/#services"  className="block text-slate-700">Services</a>
                <a href="/#working"  className="block text-slate-700">Working</a>
                <a href="/#testimonials"  className="block text-slate-700">Testimonials</a>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
