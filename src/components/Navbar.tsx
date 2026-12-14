import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'Overview', href: '#scene-1' },
  { label: 'Connections', href: '#scene-3' },
  { label: 'Services', href: '#scene-4' },
  { label: 'Industries', href: '#scene-5' },
  { label: 'Our Work', href: '#scene-6' },
  { label: 'Contact', href: '#scene-7' },
];

export function Navbar({ activeScene }: { activeScene: number }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -24, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'ivory-glass py-3 shadow-[0_8px_32px_rgba(16,44,36,0.08)]'
          : 'ivory-glass py-4 shadow-[0_4px_20px_rgba(16,44,36,0.05)]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex items-center justify-between">
        <a href="#scene-1" className="flex items-center gap-3 group shrink-0">
          <div className="w-9 h-9 rounded-full border border-[#B89A62]/60 bg-[#123B2E] flex items-center justify-center shadow-sm group-hover:scale-105 transition-transform duration-300">
            <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
              <path
                d="M4 16C4 10.5 7.5 7 12 7C16.5 7 20 10.5 20 16"
                stroke="#D6BD8C"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <line x1="3" y1="16" x2="21" y2="16" stroke="#B89A62" strokeWidth="1.6" strokeLinecap="round" />
            </svg>
          </div>
          <span className="font-serif-luxury text-xl tracking-[0.06em] font-semibold text-[#123B2E] whitespace-nowrap">
            CORPORATE BRIDGE
          </span>
        </a>

        <nav className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => {
            const targetIdx = Number(item.href.replace('#scene-', '')) - 1;
            const isActive =
              activeScene === targetIdx || (targetIdx === 0 && activeScene <= 1);
            return (
              <a
                key={item.href}
                href={item.href}
                className={`whitespace-nowrap text-xs uppercase tracking-[0.18em] font-medium transition-colors relative after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-[1px] after:bg-[#B89A62] after:transition-all after:duration-300 ${
                  isActive
                    ? 'text-[#123B2E] after:w-full'
                    : 'text-[#20231F]/70 hover:text-[#123B2E] after:w-0 hover:after:w-full'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#scene-7"
            className="hidden sm:inline-flex whitespace-nowrap items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#123B2E] text-[#FFFDF8] text-xs uppercase tracking-[0.16em] font-medium border border-[#B89A62]/50 hover:bg-[#174F40] transition-colors shadow-[0_6px_20px_rgba(18,59,46,0.18)]"
          >
            <span>Start a Conversation</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#D6BD8C]" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden p-2 rounded-lg border border-[#B89A62]/45 text-[#123B2E] bg-[#FFFDF8]/85"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden ivory-glass border-t border-[#B89A62]/25 mt-3 px-6 py-5 flex flex-col gap-4">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="text-xs uppercase tracking-[0.2em] font-medium text-[#123B2E] py-1"
            >
              {item.label}
            </a>
          ))}
        </div>
      )}
    </motion.header>
  );
}
