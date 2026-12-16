// Shared easing and spring constants — every animation on the site reads from here.
export const EASE_OUT_EXPO = [0.16, 1, 0.3, 1] as const;
export const EASE_REVEAL = [0.22, 1, 0.36, 1] as const;

export const LOADER_DURATION = 1.6;
export const LOADER_EXIT = 0.6;
export const HERO_DELAY = 0.2;

export const SPRING_MAGNETIC = { stiffness: 200, damping: 15 } as const;
export const SPRING_TILT = { stiffness: 300, damping: 20 } as const;
export const SPRING_SCROLL = { stiffness: 100, damping: 30 } as const;

export const MAGNETIC_MAX = 8;
export const TILT_MAX = 12;
export const FLIP_INTERVAL = 2400;

// Scroll reveal: y 24 → 0 + fade, used with a 0.08s stagger and a 0.2 viewport threshold.
export const revealParent = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
} as const;

export const revealChild = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE_REVEAL } },
} as const;

export const VIEWPORT = { once: true, amount: 0.2 } as const;

// Intro curtain and the hero's 3D settle that follows it.
export const INTRO_CURTAIN = 0.9;
export const HERO_SETTLE = 1.6;
export const SPRING_FLIP = { stiffness: 120, damping: 18 } as const;
export const SPRING_POINTER = { stiffness: 60, damping: 18 } as const;

// 3D project gallery (GSAP timings, in seconds).
export const STAGE_GLIDE = 0.9;
export const STAGE_ENTER = 0.7;
