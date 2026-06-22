import { motion } from "framer-motion";
import Lottie from "lottie-react";
import { FaHeart } from "react-icons/fa";
// import proposalAnimation from "../assets/lottie/proposal.json";
// import gift from "../assets/lottie/gift.gif";
function HeroSection() {
  const girlName = "alexa"; // Change here

  return (
    <section
      className=" min-h-screen flex items-center justify-center px-6 py-20 relative overflow-hidden" >
      {/* Background Glow */}
      <div className=" absolute w-125  h-125 rounded-full bg-pink-300/20  blur-[120px]  top-10left-10 " />

      <div className=" absolute w-125  h-125 rounded-full bg-purple-300/20 blur-[120px] bottom-0 right-0 "/>

      <div className=" max-w-4xl mx-auto flex  flex-col items-center justify-center text-center relative z-10" >
        {/* Lottie */}
   <motion.div
  initial={{ opacity: 0, y: 50 }}
  animate={{ opacity: 1, y: 0 }}
  transition={{ duration: 1 }}
  className="text-center"
>
  <motion.div
    animate={{ scale: [1, 1.15, 1] }}
    transition={{duration: 2,repeat: Infinity}}
  >
    <FaHeart
      className="text-pink-500 text-6xl mx-auto mb-6 "/>
  </motion.div>

  <h1 className=" text-5xl md:text-7xl font-bold text-purple-700 mb-6">Happy Birthday
    <br />{girlName} ❤️</h1>
  <p className="text-lg md:text-2xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
    You make every day brighter,
    and today is all about
    celebrating the wonderful
    person you are.
  </p>

  <div className="mt-10">
    <span
      className="px-8 py-4 rounded-full bg-white/40 backdrop-blur-lg border border-white/40 shadow-lg text-purple-700font-semibold">
      Forever Special ❤️
    </span>
  </div>
</motion.div>
      </div>
    </section>
  );
}

export default HeroSection;