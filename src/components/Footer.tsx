export function Footer() {
  return (
    <footer className="bg-[#102C24] text-[#FFFDF8]/80 border-t border-[#B89A62]/30 py-10">
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <span className="font-serif-luxury text-lg tracking-[0.1em] text-[#D6BD8C]">
            CORPORATE BRIDGE
          </span>
          <span className="text-xs text-[#FFFDF8]/35">|</span>
          <span className="text-xs tracking-[0.12em] uppercase text-[#FFFDF8]/60">
            Strategic Architectural Advisory
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-[#FFFDF8]/65">
          <a href="#scene-1" className="whitespace-nowrap hover:text-[#D6BD8C] transition-colors">
            Overview
          </a>
          <a href="#scene-4" className="whitespace-nowrap hover:text-[#D6BD8C] transition-colors">
            Services
          </a>
          <a href="#scene-5" className="whitespace-nowrap hover:text-[#D6BD8C] transition-colors">
            Industries
          </a>
          <a href="#scene-6" className="whitespace-nowrap hover:text-[#D6BD8C] transition-colors">
            Our Work
          </a>
          <a href="#scene-7" className="whitespace-nowrap hover:text-[#D6BD8C] transition-colors">
            Contact
          </a>
        </div>

        <div className="text-xs text-[#FFFDF8]/55">
          © {new Date().getFullYear()} Corporate Bridge Partners. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
