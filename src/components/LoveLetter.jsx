import { motion } from "framer-motion";
import { Typewriter } from "react-simple-typewriter";
import { FaHeart } from "react-icons/fa";

function LoveLetter() {
  const message = `
From the moment you came into my life,
every day became more beautiful.❤️

Your smile brightens my darkest days,
your kindness inspires me,❤️
and every memory we share becomes
one of my favorite treasures.❤️

Thank you for being exactly who you are.

I hope your birthday is filled with
love, laughter, happiness,❤️
and everything your heart desires.

Happy Birthday ❤️
`;

  return (
    <section className="py-24 px-6 relative">
      <motion.div
        initial={{ opacity: 0, y: 80 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="max-w-4xl mx-auto"
      >
        <div className="glass rounded-[40px] p-8 md:p-14 shadow-2xl border border-white/40 relativeoverflow-hidden">
          <div className="absolute top-4 right-4 text-pink-500"><FaHeart size={30} /></div>
          <h2 className="text-center text-4xl md:text-5xl font-bold text-purple-700 mb-10">A Letter For You 💌</h2>
          <div className="text-lg md:text-2xl leading-relaxed text-gray-700 whitespace-pre-line min-h-87.5">
            <Typewriter
              words={[message]}
              loop={1}
              cursor
              cursorStyle="|"
              typeSpeed={35}
              deleteSpeed={0}
            />
          </div>

          <motion.div
            animate={{
              rotate: [0, 3, -3, 0]
            }}
            transition={{
              repeat: Infinity,
              duration: 3
            }}
            className="absolute bottom-6 right-8 text-5xl">
            ❤️
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}

export default LoveLetter;