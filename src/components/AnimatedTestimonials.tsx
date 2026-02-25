import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const testimonials = [
  {
    quote: 'Una experiencia gastronómica incomparable. Cada plato es una obra de arte que fusiona lo mejor de Japón y Perú. El tiradito nikkei nos dejó sin palabras.',
    name: 'María Elena Rodríguez',
    source: 'TripAdvisor',
  },
  {
    quote: 'El ambiente es simplemente mágico. Desde el momento en que entras, te transportas a un mundo de elegancia y sabores extraordinarios. El miso black cod es celestial.',
    name: 'Carlos Tanaka Mejía',
    source: 'Google Reviews',
  },
  {
    quote: 'Celebramos nuestro aniversario aquí y fue perfecto. El servicio impecable, los cócteles de autor y el omakase superaron todas nuestras expectativas. Volveremos sin duda.',
    name: 'Andrea Fujimori López',
    source: 'TripAdvisor',
  },
];

export default function AnimatedTestimonials() {
  const headerRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const headerInView = useInView(headerRef, { once: true, amount: 0.5 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.15 });

  return (
    <section className="w-full bg-bg-primary px-6 md:px-14 py-20 flex flex-col items-center gap-12">
      {/* Header */}
      <div ref={headerRef} className="flex flex-col items-center gap-5 w-full">
        <motion.div
          className="h-0.5 bg-gold"
          initial={{ width: 0 }}
          animate={headerInView ? { width: 60 } : { width: 0 }}
          transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
        />
        <div className="overflow-hidden">
          <motion.h2
            className="font-heading text-3xl md:text-[40px] font-medium text-white text-center"
            initial={{ y: '100%' }}
            animate={headerInView ? { y: 0 } : { y: '100%' }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.33, 1, 0.68, 1] }}
          >
            Lo Que Dicen Nuestros Invitados
          </motion.h2>
        </div>
      </div>

      {/* Testimonials Grid */}
      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full max-w-[1328px]">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.name}
            className="flex flex-col gap-4 p-8 border border-gold-transparent"
            initial={{ opacity: 0, y: 40, scale: 0.95 }}
            animate={gridInView ? { opacity: 1, y: 0, scale: 1 } : {}}
            transition={{
              duration: 0.6,
              delay: i * 0.15,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            whileHover={{
              borderColor: 'rgba(212, 175, 55, 0.5)',
              y: -4,
              transition: { duration: 0.3 },
            }}
          >
            <motion.span
              className="font-heading text-[64px] font-medium text-gold leading-[0.5]"
              initial={{ opacity: 0, scale: 0.5 }}
              animate={gridInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: 0.3 + i * 0.15, type: 'spring' }}
            >
              &ldquo;
            </motion.span>
            <p className="font-body text-base text-white italic leading-[1.6]">{t.quote}</p>
            <span className="font-heading text-lg font-semibold text-gold">{t.name}</span>
            <span className="font-body text-xs text-text-secondary">{t.source}</span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
