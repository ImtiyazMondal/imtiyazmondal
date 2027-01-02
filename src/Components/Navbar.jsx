import React, { useState } from 'react'

function Navbar({
  darkMode,
  toggleTheme,
  activeSection = "home",
  scrollProgress = 0,
  onOpenPalette = () => {}
}) {
  const [menuOpen, setMenuOpen] = useState(false)

  const navLinks = [
    { name: "Home", href: "#home", id: "home" },
    { name: "Skills", href: "#skills", id: "skills" },
    { name: "Projects", href: "#projects", id: "projects" },
    { name: "Education", href: "#education", id: "education" },
    { name: "Contact", href: "#contact", id: "contact" },
  ]

  const isScrolled = scrollProgress > 1;

  return (
    <nav
      className={`sticky top-0 z-50 w-full px-6 md:px-12 py-4 border-b backdrop-blur-xl transition-all duration-300 ${
        darkMode
          ? isScrolled
            ? "bg-[#040508]/88 border-white/10 text-white shadow-lg shadow-black/50"
            : "bg-[#040508]/55 border-white/[0.06] text-white"
          : isScrolled
            ? "bg-white/82 border-slate-300/70 text-gray-900 shadow-md shadow-slate-300/35"
            : "bg-white/55 border-slate-300/45 text-gray-900 shadow-sm shadow-slate-200/25"
      }`}
    >
      {/* Top Scroll Progress Line */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 h-[2px] bg-transparent overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-[#A5A0FF] via-indigo-400 to-cyan-400 transition-[width] duration-150 ease-out"
          style={{ width: `${Math.min(100, Math.max(0, scrollProgress))}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto flex items-center justify-between">

        {/* Logo */}
        <a
          href="#home"
          className="group flex items-center gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#A5A0FF] rounded-xl"
        >
          <span
            className={`text-2xl md:text-3xl px-3.5 py-1.5 rounded-xl font-bold border transition-all duration-300 group-hover:scale-105 group-hover:-rotate-3 ${
              darkMode
                ? "bg-[#A5A0FF]/15 border-[#A5A0FF]/30 text-teal-400 shadow-lg shadow-[#A5A0FF]/10"
                : "bg-[#A5A0FF]/15 border-[#A5A0FF]/30 text-teal-600"
            }`}
          >
            Im
          </span>
        </a>

        {/* Desktop Navigation */}
        <div
          className={`hidden md:flex items-center gap-1 p-1.5 rounded-full border text-sm font-medium ${
            darkMode
              ? "bg-white/[0.04] border-white/10"
              : "bg-gray-100/80 border-gray-200/80"
          }`}
        >
          {navLinks.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.name}
                href={link.href}
                aria-current={isActive ? "page" : undefined}
                className={`relative px-4 py-1.5 rounded-full transition-all duration-200 ${
                  isActive
                    ? "bg-[#A5A0FF] text-[#101116] font-semibold shadow-sm shadow-[#A5A0FF]/30"
                    : darkMode
                      ? "text-gray-300 hover:text-white hover:bg-[#A5A0FF]/15"
                      : "text-gray-600 hover:text-gray-900 hover:bg-white hover:shadow-sm"
                }`}
              >
                {link.name}
              </a>
            );
          })}
        </div>

        {/* Right Side Buttons */}
        <div className="flex items-center gap-2.5">

          {/* Quick Command Palette Trigger */}
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick actions menu"
            title="Quick actions (Ctrl+K)"
            className={`inline-flex items-center gap-2 px-3 py-2 rounded-full border text-xs font-medium transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer ${
              darkMode
                ? "bg-white/[0.06] border-white/10 text-gray-300 hover:text-white hover:bg-[#A5A0FF]/15 hover:border-[#A5A0FF]/40"
                : "bg-gray-100/90 border-gray-200 text-gray-600 hover:text-indigo-700 hover:bg-indigo-50 hover:border-indigo-300"
            }`}
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none"
              viewBox="0 0 24 24" strokeWidth={2}
              stroke="currentColor" className="w-4 h-4">
              <path strokeLinecap="round" strokeLinejoin="round"
                d="m21 21-4.35-4.35M17 11a6 6 0 1 1-12 0 6 6 0 0 1 12 0Z" />
            </svg>
            <span className="hidden sm:inline">Quick</span>
            <kbd
              className={`hidden lg:inline text-[10px] font-mono px-1.5 py-0.5 rounded border ${
                darkMode
                  ? "bg-white/[0.06] border-white/15 text-gray-400"
                  : "bg-white border-gray-200 text-gray-500"
              }`}
            >
              Ctrl K
            </kbd>
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle theme"
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            className={`p-2.5 rounded-full border transition-all duration-300 hover:scale-105 hover:rotate-12 active:scale-95 cursor-pointer ${
              darkMode
                ? "bg-white/[0.06] border-white/10 text-yellow-400 hover:bg-white/10 hover:border-yellow-400/40"
                : "bg-gray-100 border-gray-200 text-indigo-600 hover:bg-indigo-50 hover:border-indigo-300"
            }`}
          >
            {darkMode ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" strokeWidth={2}
                stroke="currentColor" className="w-5 h-5">
                <circle cx="12" cy="12" r="4" />
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M12 2v2m0 16v2m10-10h-2M4 12H2m15.07-7.07-1.42 1.42M6.35 17.65l-1.42 1.42m12.72 0-1.42-1.42M6.35 6.35 4.93 4.93" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" strokeWidth={2}
                stroke="currentColor" className="w-5 h-5">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M20.985 12.486a9 9 0 1 1-9.473-9.472c.405-.022.617.463.402.807a6.5 6.5 0 0 0 8.268 8.268c.344-.215.829-.003.803.397Z" />
              </svg>
            )}
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            className={`md:hidden p-2 rounded-xl border transition-all duration-200 cursor-pointer ${
              darkMode
                ? "border-white/10 hover:bg-white/10"
                : "border-gray-200 hover:bg-gray-100"
            }`}
          >
            {menuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" strokeWidth={2}
                stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" fill="none"
                viewBox="0 0 24 24" strokeWidth={2}
                stroke="currentColor" className="w-6 h-6">
                <path strokeLinecap="round" strokeLinejoin="round"
                  d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>

        </div>
      </div>

      {/* Mobile Navigation Menu */}
      {menuOpen && (
        <div
          className={`md:hidden mt-4 pt-4 border-t animate-fade-slide-up ${
            darkMode ? "border-white/10" : "border-gray-200"
          }`}
        >
          <div className="flex flex-col gap-1.5 text-sm font-medium">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                  className={`px-3.5 py-2.5 rounded-xl transition ${
                    isActive
                      ? "bg-[#A5A0FF] text-[#101116] font-semibold"
                      : darkMode
                        ? "text-gray-200 hover:bg-[#A5A0FF]/15 hover:text-[#A5A0FF]"
                        : "text-gray-700 hover:bg-indigo-50 hover:text-indigo-700"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </div>
        </div>
      )}

    </nav>
  )
}

export default Navbar
