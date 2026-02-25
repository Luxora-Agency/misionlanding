import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function AnimatedHero() {
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '30%']);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: 0.15, delayChildren: 0.3 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: [0.25, 0.1, 0.25, 1] },
    },
  };

  const lineVariants = {
    hidden: { scaleX: 0 },
    visible: {
      scaleX: 1,
      transition: { duration: 1, delay: 1.2, ease: [0.33, 1, 0.68, 1] },
    },
  };

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative w-full h-[100vh] min-h-[700px] max-h-[900px] overflow-hidden"
    >
      {/* Parallax background */}
      <motion.div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          y: bgY,
          scale,
          backgroundImage: "url('/images/hero-bg.svg')",
        }}
      />

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-bg-primary/80" />

      {/* Content */}
      <motion.div
        className="relative z-10 flex flex-col items-center justify-center h-full px-6 md:px-14 py-20 text-center gap-8"
        style={{ opacity }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Badge */}
        <motion.div
          variants={itemVariants}
          className="flex items-center justify-center px-5 py-2 border border-gold-transparent backdrop-blur-sm"
        >
          <span className="font-body text-xs font-medium text-gold tracking-[3px]">
            COCINA NIKKEI DE AUTOR
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={itemVariants}
          className="font-heading text-4xl md:text-6xl lg:text-[64px] font-medium text-white tracking-tight max-w-[900px] leading-tight"
        >
          Donde Japón encuentra Perú
        </motion.h1>

        {/* Subheadline */}
        <motion.p
          variants={itemVariants}
          className="font-body text-base md:text-lg text-text-secondary max-w-[680px]"
        >
          Una experiencia gastronómica que fusiona la precisión japonesa con la pasión peruana
        </motion.p>

        {/* Buttons */}
        <motion.div variants={itemVariants} className="flex items-center gap-5 flex-wrap justify-center">
          <motion.a
            href="#reservas"
            className="bg-gold text-bg-primary font-body text-sm font-medium px-8 py-3.5 hover:bg-gold-light transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Reservar Mesa
          </motion.a>
          <motion.a
            href="/carta"
            className="border border-gold text-gold font-body text-sm font-medium px-8 py-3.5 hover:bg-gold hover:text-bg-primary transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.97 }}
          >
            Ver Carta
          </motion.a>
        </motion.div>

        {/* Decorative bottom line */}
        <motion.div
          className="absolute bottom-12 left-1/2 -translate-x-1/2 w-[60px] h-px bg-gold origin-center"
          variants={lineVariants}
        />
      </motion.div>
    </section>
  );
}
