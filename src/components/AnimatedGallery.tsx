import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

const images = [
  { src: '/images/gallery-interior.svg', label: 'Nuestro Interior' },
  { src: '/images/gallery-dish.svg', label: 'Platos de Autor' },
  { src: '/images/gallery-dinner.svg', label: 'La Experiencia' },
];

export default function AnimatedGallery() {
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, amount: 0.5 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.15 });

  return (
    <section id="experiencia" className="w-full bg-bg-primary px-6 md:px-14 py-20 flex flex-col items-center gap-12">
      <div ref={titleRef} className="overflow-hidden">
        <motion.h2
          className="font-heading text-3xl md:text-[40px] font-medium text-white text-center"
          initial={{ y: '100%' }}
          animate={titleInView ? { y: 0 } : { y: '100%' }}
          transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
        >
          La Experiencia Misión
        </motion.h2>
      </div>

      <div ref={gridRef} className="grid grid-cols-1 md:grid-cols-3 gap-5 w-full max-w-[1328px]">
        {images.map((img, i) => (
          <GalleryImage key={img.src} {...img} index={i} gridInView={gridInView} />
        ))}
      </div>
    </section>
  );
}

function GalleryImage({ src, label, index, gridInView }: { src: string; label: string; index: number; gridInView: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);

  return (
    <motion.div
      ref={ref}
      className="w-full h-[280px] md:h-[360px] overflow-hidden border border-gold-transparent relative group cursor-pointer"
      initial={{ opacity: 0, y: 40 }}
      animate={gridInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15, ease: [0.25, 0.1, 0.25, 1] }}
    >
      <motion.div
        className="absolute inset-0 w-full h-[120%] bg-cover bg-center transition-transform duration-700"
        style={{ y: imgY, backgroundImage: `url(${src})`, backgroundColor: '#1a1a1a' }}
      />
      {/* Hover overlay with label */}
      <motion.div
        className="absolute inset-0 bg-bg-primary/60 flex items-end p-6"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        <motion.span
          className="font-heading text-xl font-medium text-gold"
          initial={{ y: 10 }}
          whileHover={{ y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {label}
        </motion.span>
      </motion.div>
    </motion.div>
  );
}
