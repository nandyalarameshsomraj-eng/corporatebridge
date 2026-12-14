interface GalleryBackdropProps {
  activeScene: number;
}

const SCENE_ATMOSPHERES = [
  // Scene 0 (Hero): Warm architectural ivory with gentle champagne spotlight
  {
    bg: '#F3F0E8',
    radial:
      'radial-gradient(ellipse 68% 58% at 64% 46%, rgba(216, 201, 169, 0.34) 0%, rgba(232, 225, 213, 0.22) 48%, rgba(243, 240, 232, 0) 78%)',
    vignette:
      'radial-gradient(ellipse 100% 90% at 50% 50%, transparent 55%, rgba(216, 201, 169, 0.24) 100%)',
  },
  // Scene 1 (Assembly): Soft limestone & warm ivory transition
  {
    bg: '#ECE6DA',
    radial:
      'radial-gradient(ellipse 64% 54% at 42% 48%, rgba(216, 201, 169, 0.36) 0%, rgba(243, 240, 232, 0.16) 52%, transparent 80%)',
    vignette:
      'radial-gradient(ellipse 100% 90% at 50% 50%, transparent 55%, rgba(182, 154, 100, 0.14) 100%)',
  },
  // Scene 2 (Connections): Soft limestone and champagne tones
  {
    bg: '#E8E1D5',
    radial:
      'radial-gradient(ellipse 70% 55% at 62% 45%, rgba(248, 245, 237, 0.52) 0%, rgba(216, 201, 169, 0.24) 50%, transparent 80%)',
    vignette:
      'radial-gradient(ellipse 100% 90% at 50% 50%, transparent 55%, rgba(182, 154, 100, 0.18) 100%)',
  },
  // Scene 3 (Services): Warm cream with subtle architectural surface variation
  {
    bg: '#F8F5ED',
    radial:
      'radial-gradient(ellipse 68% 58% at 68% 50%, rgba(232, 225, 213, 0.55) 0%, rgba(216, 201, 169, 0.22) 48%, transparent 78%)',
    vignette:
      'radial-gradient(ellipse 100% 90% at 50% 50%, transparent 58%, rgba(216, 201, 169, 0.22) 100%)',
  },
  // Scene 4 (Industries): Deep emerald green with restrained gold gallery light
  {
    bg: '#123D30',
    radial:
      'radial-gradient(ellipse 62% 55% at 34% 48%, rgba(182, 154, 100, 0.18) 0%, rgba(24, 63, 51, 0.45) 52%, transparent 82%)',
    vignette:
      'radial-gradient(ellipse 100% 90% at 50% 50%, transparent 52%, rgba(12, 38, 30, 0.55) 100%)',
  },
  // Scene 5 (Our Work): Warm limestone with premium exhibition surface
  {
    bg: '#E8E1D5',
    radial:
      'radial-gradient(ellipse 66% 56% at 64% 48%, rgba(248, 245, 237, 0.48) 0%, rgba(216, 201, 169, 0.26) 50%, transparent 80%)',
    vignette:
      'radial-gradient(ellipse 100% 90% at 50% 50%, transparent 55%, rgba(182, 154, 100, 0.16) 100%)',
  },
  // Scene 6 (Contact): Soft champagne and warm ivory welcoming atmosphere
  {
    bg: '#EFE9DC',
    radial:
      'radial-gradient(ellipse 70% 58% at 62% 48%, rgba(248, 245, 237, 0.58) 0%, rgba(216, 201, 169, 0.30) 50%, transparent 80%)',
    vignette:
      'radial-gradient(ellipse 100% 90% at 50% 50%, transparent 55%, rgba(182, 154, 100, 0.18) 100%)',
  },
];

export function GalleryBackdrop({ activeScene }: GalleryBackdropProps) {
  const theme = SCENE_ATMOSPHERES[activeScene] ?? SCENE_ATMOSPHERES[0];
  const isEmeraldSection = activeScene === 4;

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 z-0 pointer-events-none transition-colors duration-900 ease-out overflow-hidden"
      style={{ backgroundColor: theme.bg }}
    >
      {/* Golden-hour skyline & reflecting water photograph (consistent layer, zero blend-mode snap) */}
      <img
        src="/images/gallery-bg.jpg"
        alt=""
        className="absolute inset-0 w-full h-full object-cover object-center scale-[1.02] opacity-90"
      />

      {/* Smooth emerald architectural tint for Industries (#scene-5) — fades cleanly without flicker */}
      <div
        className="absolute inset-0 transition-opacity duration-700 ease-out"
        style={{
          backgroundColor: '#123D30',
          opacity: isEmeraldSection ? 0.78 : 0,
        }}
      />

      {/* Soft warm veil for non-emerald sections */}
      <div
        className="absolute inset-0 transition-opacity duration-700 ease-out"
        style={{
          backgroundColor: theme.bg,
          opacity: isEmeraldSection ? 0 : 0.14,
        }}
      />

      {/* Gentle radial architectural spotlight */}
      <div
        className="absolute inset-0 transition-opacity duration-900"
        style={{ backgroundImage: theme.radial }}
      />

      {/* Soft depth vignette */}
      <div
        className="absolute inset-0 transition-opacity duration-900"
        style={{ backgroundImage: theme.vignette }}
      />

      {/* Subtle architectural floor horizon gradient */}
      <div
        className="absolute inset-x-0 bottom-0 h-[38vh]"
        style={{
          background:
            activeScene === 4
              ? 'linear-gradient(to top, rgba(12, 38, 30, 0.45) 0%, transparent 100%)'
              : 'linear-gradient(to top, rgba(216, 201, 169, 0.22) 0%, transparent 100%)',
        }}
      />

      {/* Fine architectural stone grain at very low opacity */}
      <div className="absolute inset-0 architectural-grain" />
    </div>
  );
}
