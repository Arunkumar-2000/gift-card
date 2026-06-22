import { motion } from "framer-motion";
import { GiSelfLove } from "react-icons/gi";
import confetti from "canvas-confetti";

function GiftBox({ onOpen }) {
  const handleOpen = () => {
    const duration = 4000;
    const end = Date.now() + duration;

    const colors = [
      "#FFD6E8",
      "#DCC6FF",
      "#D8F3FF",
      "#ffffff",
      "#ff6ec7",
      "#ff4d6d"
    ];

    const frame = () => {
      confetti({
        particleCount: 8,
        spread: 120,
        startVelocity: 30,
        origin: { x: Math.random(), y: Math.random() - 0.2 },
        colors
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };

    frame();

    confetti({
      particleCount: 250,
      spread: 180,
      startVelocity: 45,
      origin: { y: 0.6 },
      colors
    });

    setTimeout(() => {
      onOpen();
    }, 1800);
  };

  return (
    <section className="relative flex items-center justify-center min-h-screen overflow-hidden">
      <div className="absolute inset-0 bg-linear-to-br from-babyPink via-white to-skyBlue" />

      <motion.div
        className="relative z-20 flex flex-col items-center gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <motion.div
          animate={{
            y: [0, -20, 0],
            rotate: [0, 2, -2, 0]
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          whileHover={{
            scale: 1.08,
            rotate: 5
          }}
          whileTap={{
            scale: 0.92
          }}
          onClick={handleOpen}
          className="cursor-pointer relative  rounded-3xl p-12 bg-white/40 backdrop-blur-xl border border-white/40 shadow-[0_0_60px_rgba(255,182,193,0.5)] ">
          <motion.div
            animate={{
              scale: [1, 1.15, 1]
            }}
            transition={{
              duration: 2,
              repeat: Infinity
            }}
          >
            <GiSelfLove size={120} className="text-pink-500" />
          </motion.div>

          <motion.div
              className="absolute inset-0 rounded-3xl border-2 border-pink-300"
              animate={{
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.1, 1]
            }}
            transition={{duration: 2,repeat: Infinity}}
          />
        </motion.div>

        <motion.h1
          className="text-center text-3xl md:text-5xl font-bold text-purple-700"
          animate={{
            opacity: [0.5, 1, 0.5]
          }}
          transition={{
            duration: 2,
            repeat: Infinity
          }}
        >
          Click the Heart ❤️
          <br />
          to Open Your Surprise  ❤️
        </motion.h1>

        <p className="text-gray-600 text-center max-w-lg">
          A special birthday surprise is waiting for you...
        </p>
      </motion.div>
    </section>
  );
}

export default GiftBox;