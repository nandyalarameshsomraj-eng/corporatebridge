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
  const isDarkScene = activeScene === 4;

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
                  ? isDarkScene
                    ? 'opacity-100 text-[#F8F5ED] font-semibold'
                    : 'opacity-100 text-[#123D30] font-semibold'
                  : isDarkScene
                    ? 'opacity-0 group-hover:opacity-100 text-[#D8C9A9]'
                    : 'opacity-0 group-hover:opacity-100 text-[#292923]/75'
              }`}
            >
              {label}
            </span>
            <span
              className={`block rounded-full transition-all duration-300 ${
                isCurrent
                  ? isDarkScene
                    ? 'w-2.5 h-2.5 bg-[#D8C9A9] ring-2 ring-[#B69A64]'
                    : 'w-2.5 h-2.5 bg-[#123D30] ring-2 ring-[#B69A64]'
                  : isDarkScene
                    ? 'w-1.5 h-1.5 bg-[#D8C9A9]/50 group-hover:bg-[#F8F5ED]'
                    : 'w-1.5 h-1.5 bg-[#B69A64]/65 group-hover:bg-[#123D30]'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
