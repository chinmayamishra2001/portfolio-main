"use client";

import { MotionConfig, motion } from "framer-motion";

/**
 * Re-mounts on every navigation: a curtain wipes away and the page rises in.
 * The markup is identical on server and client (no hydration mismatch); reduced
 * motion is handled by CSS (curtain hidden) and MotionConfig (no movement).
 */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[80] bg-coal-2 motion-reduce:hidden"
        initial={{ clipPath: "inset(0 0 0% 0)" }}
        animate={{ clipPath: "inset(0 0 100% 0)" }}
        transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
      />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </motion.div>
    </MotionConfig>
  );
}
