/**
 * OpenScreen Motion System
 *
 * Drift-aligned physics-based animation configurations.
 * These values create natural, organic-feeling animations.
 *
 * Reference: /Users/pixelbendr/Documents/Workspace/Drift/packages/drift-ui/src/lib/animations.ts
 */

/* ========================================
   SPRING CONFIGURATIONS

   Spring physics create natural motion.
   - stiffness: How "tight" the spring is (higher = faster)
   - damping: How quickly oscillation settles (higher = less bounce)
   - mass: Weight of the object (higher = more momentum)
   ======================================== */
export const SPRINGS = {
    /** Default smooth spring - natural feel with slight settling */
    smooth: { stiffness: 280, damping: 22, mass: 0.8 },

    /** Rise up animation - widgets entering from below */
    riseUp: { stiffness: 300, damping: 26, mass: 0.5 },

    /** View transitions - heavier, more deliberate movement */
    viewTransition: { stiffness: 280, damping: 22, mass: 1.0 },

    /** Snappy - quick interactions like button clicks */
    snappy: { stiffness: 400, damping: 30 },

    /** Bouncy - playful animations with overshoot */
    bouncy: { stiffness: 300, damping: 20 },

    /** Gentle - slow, relaxed animations */
    gentle: { stiffness: 150, damping: 20 },
} as const;

/* ========================================
   STAGGER DELAYS

   Time between each item in a staggered animation.
   Used for lists, grids, and sequential reveals.
   ======================================== */
export const STAGGER = {
    /** Fast stagger - rapid sequences (30ms) */
    fast: 0.03,

    /** Default stagger - balanced timing (50ms) */
    default: 0.05,

    /** Slow stagger - dramatic reveals (100ms) */
    slow: 0.1,
} as const;

/* ========================================
   DURATION CONSTANTS (in seconds)

   For CSS transitions and non-spring animations.
   ======================================== */
export const DURATIONS = {
    /** Fast - micro-interactions (150ms) */
    fast: 0.15,

    /** Normal - standard transitions (200ms) */
    normal: 0.2,

    /** Slow - emphasis animations (300ms) */
    slow: 0.3,
} as const;

/* ========================================
   EASING FUNCTIONS

   CSS cubic-bezier curves for non-spring animations.
   ======================================== */
export const EASINGS = {
    /** Fall - gravity-inspired deceleration */
    fall: [0.25, 0.46, 0.45, 0.94] as const,

    /** Bounce - playful overshoot effect */
    bounce: [0.68, -0.55, 0.265, 1.55] as const,

    /** Stack - smooth panel stacking motion */
    stack: [0.33, 1, 0.68, 1] as const,
} as const;

/* ========================================
   FRAMER MOTION VARIANTS

   Pre-configured animation states for common patterns.
   Usage: <motion.div variants={variants.floatIn} initial="initial" animate="animate" />
   ======================================== */
export const variants = {
    /** Fade in - simple opacity transition */
    fadeIn: {
        initial: { opacity: 0 },
        animate: { opacity: 1 },
        exit: { opacity: 0 },
    },

    /** Slide up - enter from below with fade */
    slideUp: {
        initial: { opacity: 0, y: 20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: 20 },
    },

    /** Slide down - enter from above with fade */
    slideDown: {
        initial: { opacity: 0, y: -20 },
        animate: { opacity: 1, y: 0 },
        exit: { opacity: 0, y: -20 },
    },

    /** Float in - Drift signature entrance (from above with scale) */
    floatIn: {
        initial: { opacity: 0, y: -20, scale: 0.95 },
        animate: { opacity: 1, y: 0, scale: 1 },
        exit: { opacity: 0, y: -20, scale: 0.95 },
    },

    /** Scale in - grow from center with fade */
    scaleIn: {
        initial: { opacity: 0, scale: 0.95 },
        animate: { opacity: 1, scale: 1 },
        exit: { opacity: 0, scale: 0.95 },
    },

    /** Slide from right - panel entrance */
    slideFromRight: {
        initial: { opacity: 0, x: 20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: 20 },
    },

    /** Slide from left - panel entrance */
    slideFromLeft: {
        initial: { opacity: 0, x: -20 },
        animate: { opacity: 1, x: 0 },
        exit: { opacity: 0, x: -20 },
    },
} as const;

/* ========================================
   STAGGER CONTAINER VARIANT

   Parent container that orchestrates child stagger animations.
   ======================================== */
export const staggerContainer = {
    initial: {},
    animate: {
        transition: {
            staggerChildren: STAGGER.default,
            delayChildren: 0.1,
        },
    },
    exit: {
        transition: {
            staggerChildren: STAGGER.fast,
            staggerDirection: -1,
        },
    },
};

/* ========================================
   HOVER/TAP INTERACTIONS

   Pre-configured whileHover and whileTap props.
   ======================================== */
export const interactions = {
    /** Button hover - subtle scale up */
    buttonHover: {
        whileHover: { scale: 1.05 },
        whileTap: { scale: 0.98 },
        transition: { type: 'spring', ...SPRINGS.snappy },
    },

    /** Card hover - lift with shadow (combine with CSS shadow change) */
    cardHover: {
        whileHover: { scale: 1.02, y: -4 },
        transition: { type: 'spring', ...SPRINGS.smooth },
    },

    /** Icon hover - rotation effect */
    iconHover: {
        whileHover: { rotate: 8, scale: 1.1 },
        transition: { type: 'spring', ...SPRINGS.bouncy },
    },

    /** Subtle hover - minimal scale for dense UIs */
    subtleHover: {
        whileHover: { scale: 1.02 },
        whileTap: { scale: 0.99 },
        transition: { type: 'spring', ...SPRINGS.snappy },
    },
} as const;

/* ========================================
   TRANSITION PRESETS

   Ready-to-use transition configurations.
   ======================================== */
export const transitions = {
    /** Spring smooth - default spring transition */
    springSmooth: { type: 'spring' as const, ...SPRINGS.smooth },

    /** Spring snappy - quick spring */
    springSnappy: { type: 'spring' as const, ...SPRINGS.snappy },

    /** Spring bouncy - playful spring */
    springBouncy: { type: 'spring' as const, ...SPRINGS.bouncy },

    /** Tween fall - CSS-like with fall easing */
    tweenFall: { type: 'tween' as const, duration: DURATIONS.slow, ease: EASINGS.fall },

    /** Tween stack - panel stacking */
    tweenStack: { type: 'tween' as const, duration: DURATIONS.slow, ease: EASINGS.stack },
} as const;

/* ========================================
   TYPE EXPORTS
   ======================================== */
export type SpringConfig = typeof SPRINGS[keyof typeof SPRINGS];
export type VariantName = keyof typeof variants;
export type InteractionName = keyof typeof interactions;
