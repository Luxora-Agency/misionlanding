import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

export default function AnimatedCTA() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.12, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  const lineVariants = {
    hidden: { width: 0 },
    visible: {
      width: 60,
      transition: { duration: 0.8, ease: [0.33, 1, 0.68, 1] },
    },
  };

  return (
    <section id="reservas" ref={ref} className="w-full px-6 md:px-14 py-20 flex flex-col items-center justify-center">
      <motion.div
        className="w-full max-w-[1328px] flex flex-col items-center justify-center gap-8 bg-bg-secondary border border-gold-transparent px-6 md:px-[120px] py-20"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Gold line top */}
        <motion.div className="h-0.5 bg-gold" variants={lineVariants} />

        {/* Headline */}
        <div className="overflow-hidden">
          <motion.h2
            className="font-heading text-3xl md:text-[48px] font-medium text-white text-center"
            variants={itemVariants}
          >
            Reserve Su Mesa
          </motion.h2>
        </div>

        {/* Subtitle */}
        <motion.p
          className="font-body text-base md:text-lg text-text-secondary text-center leading-[1.6] max-w-[600px]"
          variants={itemVariants}
        >
          Permítanos llevarlo en un viaje culinario donde la tradición japonesa
          y la pasión peruana se encuentran en cada plato
        </motion.p>

        {/* Buttons */}
        <motion.div className="flex items-center gap-5 flex-wrap justify-center" variants={itemVariants}>
          <motion.a
            href="#"
            className="bg-gold text-bg-primary font-body text-sm font-medium tracking-[2px] px-10 py-4 hover:bg-gold-light transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Reservar Ahora
          </motion.a>
          <motion.a
            href="tel:+5112345678"
            className="border border-gold text-gold font-body text-sm font-medium tracking-[2px] px-10 py-4 hover:bg-gold hover:text-bg-primary transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Llamar al Restaurante
          </motion.a>
        </motion.div>

        {/* Gold line bottom */}
        <motion.div className="h-0.5 bg-gold" variants={lineVariants} />
      </motion.div>
    </section>
  );
}
