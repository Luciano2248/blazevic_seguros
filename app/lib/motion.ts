import type { Transition } from "framer-motion";

export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const smoothTransition = (duration = 0.7): Transition => ({
  duration,
  ease: EASE,
});
