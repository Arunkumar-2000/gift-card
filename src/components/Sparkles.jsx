import { motion } from "framer-motion";

const sparkles = Array.from(
  { length: 40 },
  (_, i) => ({
    id: i,
    left: Math.random() * 100,
    top: Math.random() * 100,
    delay: Math.random() * 3,
    duration: Math.random() * 3 + 2
  })
);

function Sparkles() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="absolute w-2 h-2 rounded-full bg-white shadow-[0_0_15px_white]"
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`
          }}
          animate={{
            scale: [0, 1.5, 0],
            opacity: [0, 1, 0]
          }}
          transition={{
            duration: sparkle.duration,
            repeat: Infinity,
            delay: sparkle.delay
          }}
        />
      ))}
    </div>
  );
}

export default Sparkles;