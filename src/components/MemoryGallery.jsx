import { useState } from "react";
import { memories } from "../data/memories";
import { motion } from "framer-motion";
import {Swiper,SwiperSlide} from "swiper/react";
import {Autoplay,EffectCoverflow} from "swiper/modules";
import "swiper/css";
import "swiper/css/effect-coverflow";

function MemoryGallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section className="py-24 px-6 relative overflow-hidden">
      <motion.div
        initial={{opacity: 0,y: 50}}
        whileInView={{opacity: 1,y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.8}}
      >
        <h2 className="text-center text-5xl font-bold text-purple-700 mb-4 " >
          Our Beautiful Memories 📸
        </h2>

        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-16 " >
          Every picture tells a story,
          every memory holds a special
          place in my heart.
        </p>
      </motion.div>

      <Swiper
        modules={[Autoplay,EffectCoverflow]}
        effect="coverflow"
        centeredSlides
        loop
        grabCursor
        autoplay={{delay: 2500,disableOnInteraction: false}}
        coverflowEffect={{
          rotate: 20,
          stretch: 0,
          depth: 150,
          modifier: 2,
          slideShadows: false
        }}
        slidesPerView={1}
        breakpoints={{768: {slidesPerView: 3}}}
      >
        {memories.map((memory, index) => (
          <SwiperSlide key={index}>
            <motion.div
              whileHover={{scale: 1.05}}
              onClick={() => setSelected(memory) }
              className="cursor-pointer glass rounded-3xl overflow-hidden shadow-xl " >
              <img
                src={memory.image}
                alt={memory.caption}
                className=" w-full  h-105 object-cover " />

              <div className="p-5">
                <h3 className=" text-lg font-semibold text-purple-700 ">{memory.date} </h3>
                <p className="text-gray-600 mt-2">{memory.caption}</p>
              </div>
            </motion.div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Modal */}

      {selected && (
        <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          onClick={() =>
            setSelected(null)
          }
          className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center p-4 " >
          <motion.div
            initial={{scale: 0.8 }}
            animate={{scale: 1}}
            onClick={(e) =>e.stopPropagation()}
            className="max-w-4xl w-full "  >
            <img
              src={selected.image}
              alt=""
              className="rounded-3xl w-full max-h-[80vh] object-cover "/>

            <div className=" text-center text-white mt-4 " >
              <h3 className="text-2xl font-bold">{selected.date}</h3>
              <p className="mt-2">{selected.caption}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </section>
  );
}

export default MemoryGallery;