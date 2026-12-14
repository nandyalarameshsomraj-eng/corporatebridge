import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, CheckCircle2, Send } from 'lucide-react';

const SERVICES_LIST = [
  {
    title: 'Business Consulting',
    summary:
      'Aligning leadership teams, operating models, and capital allocation so complex organizations execute with clarity.',
  },
  {
    title: 'Digital Solutions',
    summary:
      'Designing resilient digital platforms, data architectures, and customer workflows that simplify day-to-day operations.',
  },
  {
    title: 'Technology Consulting',
    summary:
      'Modernizing core infrastructure, cloud governance, and enterprise security without disrupting ongoing operations.',
  },
  {
    title: 'Business Development',
    summary:
      'Opening new commercial corridors through strategic partnerships, joint ventures, and disciplined market expansion.',
  },
  {
    title: 'Strategic Planning',
    summary:
      'Translating long-term board ambitions into measurable multi-year roadmaps, governance charters, and investment priorities.',
  },
];

const INDUSTRIES_LIST = [
  {
    name: 'Financial Institutions',
    note: 'Governance, core modernization, and cross-border regulatory alignment.',
  },
  {
    name: 'Infrastructure & Energy',
    note: 'Long-horizon project structuring and joint-venture execution.',
  },
  {
    name: 'Manufacturing & Supply Chain',
    note: 'Operational resilience, supplier integration, and digital visibility.',
  },
  {
    name: 'Enterprise Technology',
    note: 'Commercial scaling, platform architecture, and strategic M&A.',
  },
];

const WORK_CASES = [
  {
    client: 'European Industrial Group',
    title: 'Cross-Border M&A Integration',
    outcome: 'Unified operations across 11 jurisdictions within nine months of close.',
  },
  {
    client: 'Regional Financial Holdings',
    title: 'Core Platform Modernization',
    outcome: 'Reduced settlement latency by 42% while strengthening compliance controls.',
  },
  {
    client: 'Middle East Infrastructure Fund',
    title: 'Joint Venture & Market Entry',
    outcome: 'Structured a $1.4B bilateral partnership across energy and logistics.',
  },
];

interface StoryOverlayProps {
  activeServiceIndex: number;
}

export function StoryOverlay({ activeServiceIndex }: StoryOverlayProps) {
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    organization: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="relative z-10 pointer-events-none">
      {/* ================= SCENE 1: INTRODUCTION ================= */}
      <section
        id="scene-1"
        className="min-h-[100svh] flex flex-col justify-between max-w-7xl mx-auto px-6 md:px-10 pt-28 pb-10"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl p-6 sm:p-8 rounded-3xl ivory-glass shadow-[0_20px_50px_rgba(16,44,36,0.06)] pointer-events-auto"
        >
          <span className="inline-block text-[11px] uppercase tracking-[0.24em] font-semibold text-[#B89A62] mb-4">
            01 — Corporate Bridge
          </span>
          <h1 className="font-serif-luxury text-4xl sm:text-6xl leading-[1.05] font-medium text-[#123B2E] mb-5">
            Where Strategy <br />
            Meets <span className="italic text-gold-metallic">Enduring Structure</span>
          </h1>
          <p className="text-sm sm:text-base text-[#20231F]/80 leading-relaxed max-w-md mb-8">
            We partner with executive boards, family enterprises, and institutional leaders to
            connect strategy, technology, and capital across borders.
          </p>
          <a
            href="#scene-2"
            className="inline-flex items-center gap-2.5 px-6 py-3 rounded-full ivory-glass text-xs uppercase tracking-[0.18em] font-medium text-[#123B2E] hover:border-[#B89A62] transition-colors"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="w-3.5 h-3.5 text-[#B89A62]" />
          </a>
        </motion.div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#FFFDF8]/90 px-4 py-2 rounded-full emerald-glass w-full sm:w-auto self-start sm:self-auto pointer-events-auto">
            <span>Zurich · London · Singapore · Abu Dhabi</span>
            <span className="hidden sm:inline ml-6 text-[#D8C9A9]">Scroll-Driven 3D Experience</span>
          </div>

          <div
            aria-label="Creator signature"
            className="select-none pointer-events-none font-serif-luxury italic text-sm sm:text-base tracking-[0.22em] uppercase text-[#FFFDF8]/55 drop-shadow-[0_1px_6px_rgba(16,44,36,0.45)] self-end sm:self-auto"
          >
            By Abhi Nandyala
          </div>
        </div>
      </section>

      {/* ================= SCENE 2: THE BRIDGE COMES ALIVE ================= */}
      <section
        id="scene-2"
        className="min-h-[100svh] flex items-center max-w-7xl mx-auto px-6 md:px-10 py-24"
      >
        <div className="ml-auto max-w-md p-8 sm:p-10 rounded-3xl ivory-glass shadow-[0_24px_60px_rgba(16,44,36,0.08)] pointer-events-auto">
          <span className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#B89A62] block mb-3">
            02 — Precision Assembly
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#123B2E] leading-[1.12] mb-4">
            Built to Carry Complexity
          </h2>
          <p className="text-sm sm:text-base text-[#20231F]/80 leading-relaxed mb-5">
            Every lasting enterprise depends on how its parts fit together. We align governance,
            operating architecture, and commercial execution so decisions hold under pressure.
          </p>
          <div className="pt-4 border-t border-[#B89A62]/30 flex items-center justify-between text-xs text-[#174F40] font-medium">
            <span>Structural Clarity</span>
            <span>Measurable Execution</span>
          </div>
        </div>
      </section>

      {/* ================= SCENE 3: BUSINESS CONNECTIONS ================= */}
      <section
        id="scene-3"
        className="min-h-[100svh] flex items-end md:items-center max-w-7xl mx-auto px-6 md:px-10 py-24"
      >
        <div className="max-w-lg p-8 sm:p-10 rounded-3xl limestone-glass shadow-[0_24px_60px_rgba(18,61,48,0.08)] pointer-events-auto">
          <span className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#B89A62] block mb-3">
            03 — Business Connections
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#123B2E] leading-[1.12] mb-4">
            Connecting Markets, Partners, and Capital
          </h2>
          <p className="text-sm sm:text-base text-[#20231F]/80 leading-relaxed mb-6">
            Growth rarely happens in isolation. We build trusted bridges between regional
            operators, institutional investors, and global technology partners—turning fragmented
            opportunities into coordinated momentum.
          </p>
          <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#B89A62]/30">
            <div>
              <div className="font-serif-luxury text-2xl font-semibold text-[#123B2E]">28</div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#20231F]/70">
                Jurisdictions
              </div>
            </div>
            <div>
              <div className="font-serif-luxury text-2xl font-semibold text-[#123B2E]">140+</div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#20231F]/70">
                Mandates
              </div>
            </div>
            <div>
              <div className="font-serif-luxury text-2xl font-semibold text-[#123B2E]">100%</div>
              <div className="text-[11px] uppercase tracking-[0.14em] text-[#20231F]/70">
                Independent
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SCENE 4: OUR SERVICES ================= */}
      <section
        id="scene-4"
        className="min-h-[100svh] flex items-center max-w-7xl mx-auto px-6 md:px-10 py-20"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
          <div className="lg:col-span-5 p-8 sm:p-10 rounded-3xl ivory-glass shadow-[0_24px_60px_rgba(16,44,36,0.08)] pointer-events-auto">
            <span className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#B89A62] block mb-3">
              04 — Our Services
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#123B2E] leading-[1.12] mb-6">
              Five Disciplines, One Cohesive Practice
            </h2>

            <div className="space-y-3">
              {SERVICES_LIST.map((svc, idx) => {
                const isActive = idx === activeServiceIndex;
                return (
                  <div
                    key={svc.title}
                    className={`p-4 rounded-2xl border transition-all duration-500 ${
                      isActive
                        ? 'bg-[#123B2E] text-[#FFFDF8] border-[#B89A62] shadow-md'
                        : 'bg-[#FFFDF8]/65 text-[#20231F] border-[#E8E0D2]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <h3 className="font-serif-luxury text-xl font-medium">{svc.title}</h3>
                      <span
                        className={`text-xs font-serif-luxury italic ${
                          isActive ? 'text-[#D6BD8C]' : 'text-[#B89A62]'
                        }`}
                      >
                        0{idx + 1}
                      </span>
                    </div>
                    {isActive && (
                      <p className="text-xs sm:text-sm text-[#FFFDF8]/85 leading-relaxed mt-1.5">
                        {svc.summary}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* ================= SCENE 5: INDUSTRIES ================= */}
      <section
        id="scene-5"
        className="min-h-[100svh] flex items-center max-w-7xl mx-auto px-6 md:px-10 py-24"
      >
        <div className="ml-auto max-w-xl p-8 sm:p-10 rounded-3xl ivory-glass shadow-[0_28px_70px_rgba(10,30,24,0.28)] pointer-events-auto">
          <span className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#B89A62] block mb-3">
            05 — Industries
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#123B2E] leading-[1.12] mb-6">
            Sector Depth Where Precision Matters
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {INDUSTRIES_LIST.map((ind) => (
              <div
                key={ind.name}
                className="p-4 rounded-2xl bg-[#F8F6F0]/90 border border-[#E8E0D2]"
              >
                <h3 className="font-serif-luxury text-xl font-medium text-[#123B2E] mb-1.5">
                  {ind.name}
                </h3>
                <p className="text-xs text-[#20231F]/75 leading-relaxed">{ind.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SCENE 6: OUR WORK ================= */}
      <section
        id="scene-6"
        className="min-h-[100svh] flex items-center max-w-7xl mx-auto px-6 md:px-10 py-24"
      >
        <div className="max-w-xl p-8 sm:p-10 rounded-3xl emerald-glass text-[#FFFDF8] shadow-[0_24px_60px_rgba(16,44,36,0.22)] pointer-events-auto">
          <span className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#D6BD8C] block mb-3">
            06 — Our Work
          </span>
          <h2 className="font-serif-luxury text-3xl sm:text-4xl font-medium text-[#FFFDF8] leading-[1.12] mb-6">
            Selected Client Mandates
          </h2>

          <div className="space-y-4">
            {WORK_CASES.map((item) => (
              <div
                key={item.title}
                className="p-4 rounded-2xl bg-[#123B2E]/80 border border-[#B89A62]/35"
              >
                <div className="text-[10px] uppercase tracking-[0.2em] text-[#D6BD8C] mb-1">
                  {item.client}
                </div>
                <h3 className="font-serif-luxury text-xl font-medium text-[#FFFDF8] mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-[#FFFDF8]/80 leading-relaxed">{item.outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================= SCENE 7: FINAL EXPERIENCE & CONTACT ================= */}
      <section
        id="scene-7"
        className="min-h-[100svh] flex items-center max-w-7xl mx-auto px-6 md:px-10 py-24"
      >
        <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 p-8 sm:p-10 rounded-3xl ivory-glass shadow-[0_24px_60px_rgba(16,44,36,0.10)] pointer-events-auto">
            <span className="text-[11px] uppercase tracking-[0.24em] font-semibold text-[#B89A62] block mb-3">
              07 — Private Correspondence
            </span>
            <h2 className="font-serif-luxury text-3xl sm:text-5xl font-medium text-[#123B2E] leading-[1.08] mb-4">
              Let Us Build Your Next <span className="italic text-gold-metallic">Bridge</span>
            </h2>
            <p className="text-sm sm:text-base text-[#20231F]/80 leading-relaxed mb-6">
              Share your mandate in confidence. A Managing Partner will respond directly within one
              business day.
            </p>

            {submitted ? (
              <div className="py-8 text-center">
                <div className="w-12 h-12 rounded-full bg-[#123B2E] text-[#D6BD8C] flex items-center justify-center mx-auto mb-4">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="font-serif-luxury text-2xl text-[#123B2E] mb-2">
                  Inquiry Received
                </h3>
                <p className="text-sm text-[#20231F]/75 mb-6">
                  Thank you, {formState.name || 'Partner'}. We will be in touch shortly.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setFormState({ name: '', organization: '', email: '', message: '' });
                  }}
                  className="px-5 py-2 rounded-full border border-[#123B2E]/30 text-xs uppercase tracking-[0.16em] text-[#123B2E]"
                >
                  New Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <input
                    type="text"
                    required
                    value={formState.name}
                    onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                    placeholder="Full Name"
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#B89A62]/40 text-sm text-[#20231F] placeholder:text-[#20231F]/45 focus:outline-none focus:border-[#123B2E]"
                  />
                  <input
                    type="text"
                    required
                    value={formState.organization}
                    onChange={(e) => setFormState({ ...formState, organization: e.target.value })}
                    placeholder="Organization"
                    className="w-full px-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#B89A62]/40 text-sm text-[#20231F] placeholder:text-[#20231F]/45 focus:outline-none focus:border-[#123B2E]"
                  />
                </div>
                <input
                  type="email"
                  required
                  value={formState.email}
                  onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                  placeholder="Corporate Email"
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#B89A62]/40 text-sm text-[#20231F] placeholder:text-[#20231F]/45 focus:outline-none focus:border-[#123B2E]"
                />
                <textarea
                  rows={3}
                  required
                  value={formState.message}
                  onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                  placeholder="Brief overview of your objectives..."
                  className="w-full px-4 py-3 rounded-xl bg-[#FFFDF8] border border-[#B89A62]/40 text-sm text-[#20231F] placeholder:text-[#20231F]/45 focus:outline-none focus:border-[#123B2E] resize-none"
                />
                <button
                  type="submit"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#123B2E] text-[#FFFDF8] text-xs uppercase tracking-[0.18em] font-medium border border-[#B89A62]/50 hover:bg-[#174F40] transition-colors cursor-pointer"
                >
                  <span>Send Confidential Brief</span>
                  <Send className="w-3.5 h-3.5 text-[#D6BD8C]" />
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-6 flex flex-col items-start lg:items-end justify-end pointer-events-auto">
            <a
              href="#scene-1"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full ivory-glass text-xs uppercase tracking-[0.18em] text-[#123B2E] hover:border-[#B89A62]"
            >
              <span>Return to Beginning</span>
              <ArrowUpRight className="w-3.5 h-3.5 text-[#B89A62]" />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
