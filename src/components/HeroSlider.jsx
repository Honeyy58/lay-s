import { useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { motion } from 'framer-motion';
import gsap from 'gsap';
import 'swiper/css';
import 'swiper/css/pagination';

const slides = [
  {
    id: 1,
    title: 'Classic Lay’s',
    subtitle: 'Crispy, light, and irresistible',
    bg: 'linear-gradient(135deg, #FFE44D 0%, #FFF7B2 100%)',
  },
  {
    id: 2,
    title: 'Barbecue Blast',
    subtitle: 'Smoky and bold flavor adventure',
    bg: 'linear-gradient(135deg, #ffcc80 0%, #fff2e0 100%)',
  },
  {
    id: 3,
    title: 'Sour Cream & Onion',
    subtitle: 'Tangy goodness in every bite',
    bg: 'linear-gradient(135deg, #b2f0e9 0%, #eafffb 100%)',
  },
];

export default function HeroSlider() {
  const chipRefs = useRef([]);

  useEffect(() => {
    const tl = gsap.timeline({ repeat: -1, yoyo: true });
    chipRefs.current.forEach((el, i) => {
      tl.to(el, { y: -10 - i * 5, duration: 2 + i * 0.3, ease: 'sine.inOut' }, 0);
    });
  }, []);

  return (
    <div className="relative">
      <Swiper
        modules={[Autoplay, Pagination]}
        autoplay={{ delay: 3500, disableOnInteraction: false }}
        pagination={{ clickable: true }}
        loop
        className="w-full h-[60vh] md:h-[70vh]"
      >
        {slides.map((s) => (
          <SwiperSlide key={s.id}>
            <div style={{ background: s.bg }} className="h-full w-full grid place-items-center">
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="text-center">
                <h2 className="text-4xl md:text-6xl font-extrabold text-laysRed">{s.title}</h2>
                <p className="mt-2 text-lg md:text-2xl">{s.subtitle}</p>
                <button className="mt-6 px-6 py-3 rounded-full bg-laysRed text-white hover:shadow-glow transition btn-ripple">Explore</button>
              </motion.div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Floating chips */}
      <div className="pointer-events-none absolute inset-0">
        {[...Array(5)].map((_, i) => (
          <span
            key={i}
            ref={(el) => (chipRefs.current[i] = el)}
            className="absolute h-6 w-10 rounded-full bg-laysYellow/80 shadow-glow"
            style={{ top: `${10 + i * 15}%`, left: `${i * 18}%` }}
          />
        ))}
      </div>
    </div>
  );
}