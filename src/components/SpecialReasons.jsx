import { motion } from "framer-motion";
import { reasons } from "../data/reasons";

function SpecialReasons() {
  return (
    <section className="py-24 px-6">
      <motion.div
        initial={{
          opacity: 0,
          y: 60
        }}
        whileInView={{
          opacity: 1,
          y: 0
        }}
        viewport={{
          once: true
        }}
        transition={{
          duration: 0.8
        }}
      >
        <h2 className="text-center text-5xl font-bold text-purple-700 mb-5">Why You're So Special ❤️</h2>

        <p className="text-center text-gray-600 mb-16">
          Just a few reasons why you're
          amazing.
        </p>
      </motion.div>

      <div className="max-w-6xl mx-auto grid md:grid-cols-4 gap-6">
        {reasons.map((reason, index) => (
          <motion.div
            key={index}
            initial={{
              opacity: 0,
              scale: 0.7
            }}
            whileInView={{
              opacity: 1,
              scale: 1
            }}
            viewport={{
              once: true
            }}
            transition={{
              delay: index * 0.1
            }}
            whileHover={{
              scale: 1.05,
              y: -10
            }}
            className="glass rounded-3xl p-8 text-center shadow-xl cursor-pointer">
            <div className="text-4xl mb-4"> ❤️  </div>

            <h3 className="text-xl font-semibold text-purple-700">{reason}</h3>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

export default SpecialReasons;