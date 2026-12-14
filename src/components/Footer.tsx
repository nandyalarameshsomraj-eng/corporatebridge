const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="bg-[#123D30] text-[#F8F5ED]/85 border-t border-[#B69A64]/35 py-11">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="font-serif-luxury text-lg tracking-[0.1em] text-[#D8C9A9]">
            CORPORATE BRIDGE
          </span>
          <span className="text-xs text-[#F8F5ED]/35">|</span>
          <span className="text-xs tracking-[0.12em] uppercase text-[#F8F5ED]/65">
            Strategic Architectural Advisory
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-[#F8F5ED]/70">
          <a href="#scene-1" className="whitespace-nowrap hover:text-[#D8C9A9] transition-colors">
            Overview
          </a>
          <a href="#scene-4" className="whitespace-nowrap hover:text-[#D8C9A9] transition-colors">
            Services
          </a>
          <a href="#scene-5" className="whitespace-nowrap hover:text-[#D8C9A9] transition-colors">
            Industries
          </a>
          <a href="#scene-6" className="whitespace-nowrap hover:text-[#D8C9A9] transition-colors">
            Our Work
          </a>
          <a href="#scene-7" className="whitespace-nowrap hover:text-[#D8C9A9] transition-colors">
            Contact
          </a>
        </div>

        <div className="text-xs text-[#F8F5ED]/55">
          © {CURRENT_YEAR} Corporate Bridge Partners. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
