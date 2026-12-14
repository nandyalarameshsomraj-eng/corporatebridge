const SCENE_LABELS = [
  'Introduction',
  'Architecture',
  'Connections',
  'Services',
  'Industries',
  'Our Work',
  'Contact',
];

export function SceneProgressRail({ activeScene }: { activeScene: number }) {
  return (
    <aside
      aria-label="Scene navigation"
      className="fixed right-5 top-1/2 -translate-y-1/2 z-40 hidden xl:flex flex-col items-end gap-3"
    >
      {SCENE_LABELS.map((label, idx) => {
        const isCurrent = activeScene === idx;
        return (
          <a
            key={label}
            href={`#scene-${idx + 1}`}
            className="group flex items-center gap-2.5 py-0.5"
            aria-label={`Jump to ${label}`}
          >
            <span
              className={`text-[10px] uppercase tracking-[0.2em] transition-all duration-300 ${
                isCurrent
                  ? 'opacity-100 text-[#123B2E] font-semibold'
                  : 'opacity-0 group-hover:opacity-100 text-[#20231F]/70'
              }`}
            >
              {label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isCurrent
                  ? 'w-2.5 h-2.5 bg-[#123B2E] ring-2 ring-[#B89A62]'
                  : 'w-1.5 h-1.5 bg-[#B89A62]/60 group-hover:bg-[#123B2E]'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
