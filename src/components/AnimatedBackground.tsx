import { motion } from "motion/react";

export function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-50 overflow-hidden bg-neutral-950">
      {/* Gold Blob */}
      <motion.div
        className="absolute -top-[15%] -left-[10%] w-[75%] h-[75%] rounded-full bg-amber-500/40 blur-[150px]"
        animate={{ x: [0, -200, 0], y: [0, 80, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      {/* Green Blob */}
      <motion.div
        className="absolute top-[15%] right-[10%] w-[65%] h-[65%] rounded-full bg-emerald-500/40 blur-[130px]"
        animate={{ x: [0, -250, 0], y: [0, 180, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
      />
      {/* Subtle Particles */}
      <div className="absolute inset-0">
        {[...Array(40)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute h-1.5 w-1.5 rounded-full bg-white/40"
            initial={{
              x: Math.random() * 100 + "%",
              y: Math.random() * 100 + "%",
            }}
            animate={{
              y: [Math.random() * 100 + "%", Math.random() * 100 + "%"],
              x: [Math.random() * 100 + "%", Math.random() * 100 + "%"],
            }}
            transition={{
              duration: Math.random() * 20 + 10,
              repeat: Infinity,
              ease: "linear",
            }}
          />
        ))}
      </div>
    </div>
  );
}
