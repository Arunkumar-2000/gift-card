import { motion } from "framer-motion";
import { FaHeart } from "react-icons/fa";

const hearts = Array.from(
  { length: 25 },
  (_, i) => ({
    id: i,
    left: Math.random() * 100,
    size: Math.random() * 24 + 12,
    duration: Math.random() * 12 + 8,
    delay: Math.random() * 5
  })
);

function FloatingHearts() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute"
          style={{
            left: `${heart.left}%`
          }}
          initial={{
            y: "110vh",
            opacity: 0
          }}
          animate={{
            y: "-20vh",
            opacity: [0, 1, 1, 0],
            x: [0, 20, -20, 0]
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear"
          }}
        >
          <FaHeart
            size={heart.size}
            className={`
              ${
                heart.id % 4 === 0
                  ? "text-pink-400"
                  : heart.id % 4 === 1
                  ? "text-purple-400"
                  : heart.id % 4 === 2
                  ? "text-blue-300"
                  : "text-rose-300"
              }
            `}
          />
        </motion.div>
      ))}
    </div>
  );
}

export default FloatingHearts;