import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { useEffect } from "react";

function FinalMessage() {
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 300,
        spread: 180,
        startVelocity: 40,
        origin: {
          x: 0.5,
          y: 0.6
        }
      });
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      className="min-h-screen flex items-center justify-center px-6 py-24 relative overflow-hidden">
      <motion.div
        className="absolute w-125 h-125 rounded-full bg-pink-300/20 blur-[140px]"
        animate={{scale: [1, 1.2, 1]}}
        transition={{
          repeat: Infinity,
          duration: 5
        }}
      />

      <motion.div
        initial={{
          opacity: 0,
          y: 80
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true
        }}
        transition={{
          duration: 1
        }}
        className="relative z-10 max-w-4xl text-center"
      >
        <motion.h1
          animate={{
            scale: [1, 1.05, 1]
          }}
          transition={{
            repeat: Infinity,
            duration: 2
          }}
          className="text-6xl md:text-8xl font-bold text-purple-700 mb-8">
          Happy Birthday ❤️
        </motion.h1>

        <motion.p
          className="text-xl md:text-3xl text-gray-700 leading-relaxed"
          initial={{opacity: 0}}
          whileInView={{opacity: 1}}
          transition={{delay: 0.5}}
        >
          May all your dreams come true,
          and may your life always be
          filled with happiness, love,
          beautiful memories,
          and endless reasons to smile.
        </motion.p>

        <motion.div
          className="mt-12 text-6xl"
          animate={{y: [0, -15, 0]}}
          transition={{
            repeat: Infinity,
            duration: 2
          }}
        >
          ❤️ 🎂 🎉 ❤️
        </motion.div>

        <div className="mt-12 text-purple-600 text-xl font-semibold">Forever Yours ❤️</div>
      </motion.div>
    </section>
  );
}

export default FinalMessage;