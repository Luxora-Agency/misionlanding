import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const stats = [
  { number: '15+', label: 'Años de Experiencia' },
  { number: '★', label: 'Chef Nikkei Premiado' },
  { number: '100%', label: 'Ingredientes Selectos' },
];

export default function AnimatedAbout() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const textInView = useInView(textRef, { once: true, amount: 0.3 });
  const statsInView = useInView(statsRef, { once: true, amount: 0.3 });

  const { scrollYProgress } = useScroll({
    target: imageRef,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  const titleRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, amount: 0.5 });

  return (
    <section ref={sectionRef} className="w-full border-t border-border px-6 md:px-14 py-20 flex flex-col items-center gap-12">
      {/* Section Title */}
      <div ref={titleRef} className="overflow-hidden">
        <motion.h2
          className="font-heading text-3xl md:text-[40px] font-medium text-white text-center"
          initial={{ y: '100%' }}
          animate={titleInView ? { y: 0 } : { y: '100%' }}
          transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
        >
          Nuestra Esencia
        </motion.h2>
      </div>

      {/* Content Row */}
      <div className="flex flex-col lg:flex-row items-center gap-14 w-full max-w-[1328px]">
        {/* Chef Image with Parallax */}
        <motion.div
          ref={imageRef}
          className="w-full lg:w-[580px] h-[300px] md:h-[440px] overflow-hidden shrink-0 relative"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
        >
          <motion.div
            className="absolute inset-0 w-full h-[120%] bg-cover bg-center"
            style={{ y: imgY, backgroundImage: "url('/images/chef.svg')", backgroundColor: '#1a1a1a' }}
          />
        </motion.div>

        {/* Text Block */}
        <div ref={textRef} className="flex flex-col justify-center gap-6 flex-1">
          <motion.h3
            className="font-heading text-2xl font-medium text-gold"
            initial={{ opacity: 0, y: 20 }}
            animate={textInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.25, 0.1, 0.25, 1] }}
          >
            La fusión perfecta
          </motion.h3>
          <motion.p
            className="font-body text-base text-text-secondary leading-[1.6]"
            initial={{ opacity: 0, y: 20 }}
            animate={textInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
          >
            En Misión, cada plato es un diálogo entre dos culturas milenarias. La precisión del corte japonés se encuentra con la intensidad de los sabores peruanos, creando una experiencia única que trasciende fronteras. Nuestro chef combina técnicas ancestrales con ingredientes de la más alta calidad, honrando la tradición mientras abraza la innovación.
          </motion.p>
          <motion.div
            className="h-0.5 bg-gold"
            initial={{ width: 0 }}
            animate={textInView ? { width: 64 } : { width: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.33, 1, 0.68, 1] }}
          />
        </div>
      </div>

      {/* Separator */}
      <motion.div
        className="w-full max-w-[1328px] h-px bg-border"
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      />

      {/* Stats Row */}
      <div ref={statsRef} className="flex flex-col sm:flex-row items-center justify-around w-full max-w-[1328px] gap-8">
        {stats.map((stat, i) => (
          <motion.div
            key={stat.label}
            className="flex flex-col items-center gap-2"
            initial={{ opacity: 0, y: 30 }}
            animate={statsInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: i * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <motion.span
              className="font-heading text-5xl font-medium text-gold"
              initial={{ scale: 0.8 }}
              animate={statsInView ? { scale: 1 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + i * 0.15, type: 'spring', stiffness: 200 }}
            >
              {stat.number}
            </motion.span>
            <span className="font-body text-sm font-medium text-white">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
