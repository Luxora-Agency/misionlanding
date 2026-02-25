import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const dishes = [
  {
    name: 'Tiradito Nikkei',
    description: 'Finas láminas de pescado blanco con salsa de maracuyá, leche de tigre y aceite de sésamo tostado',
    price: 'S/ 68',
    image: '/images/dish-tiradito.svg',
  },
  {
    name: 'Ceviche Nikkei',
    description: 'Corvina curada en yuzu con ají limo, cebolla morada crujiente y chips de wonton',
    price: 'S/ 72',
    image: '/images/dish-ceviche.svg',
  },
  {
    name: 'Miso Black Cod',
    description: 'Bacalao negro glaseado en miso blanco con puré de camote morado y reducción de sake',
    price: 'S/ 95',
    image: '/images/dish-miso.svg',
  },
  {
    name: 'Gyozas de Ají de Gallina',
    description: 'Empanadillas japonesas rellenas de ají de gallina con salsa ponzu y rocoto cremoso',
    price: 'S/ 52',
    image: '/images/dish-gyoza.svg',
  },
  {
    name: 'Tuna Tataki',
    description: 'Atún sellado con costra de sésamo negro, ensalada de daikon y vinagreta de anticucho',
    price: 'S/ 78',
    image: '/images/dish-sashimi.svg',
  },
  {
    name: 'Matcha Brûlée',
    description: 'Crème brûlée de matcha ceremonial con mochi de lúcuma y polvo de oro comestible',
    price: 'S/ 45',
    image: '/images/dish-lomo.svg',
  },
];

export default function AnimatedMenu() {
  const titleRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const titleInView = useInView(titleRef, { once: true, amount: 0.5 });
  const gridInView = useInView(gridRef, { once: true, amount: 0.1 });

  return (
    <section id="carta" className="w-full bg-bg-primary px-6 md:px-14 py-20 flex flex-col items-center gap-12">
      {/* Header */}
      <div ref={titleRef} className="flex flex-col items-center gap-3 w-full">
        <div className="overflow-hidden">
          <motion.h2
            className="font-heading text-3xl md:text-[40px] font-medium text-white text-center"
            initial={{ y: '100%' }}
            animate={titleInView ? { y: 0 } : { y: '100%' }}
            transition={{ duration: 0.7, ease: [0.33, 1, 0.68, 1] }}
          >
            Nuestra Carta
          </motion.h2>
        </div>
        <motion.p
          className="font-body text-base text-text-secondary text-center"
          initial={{ opacity: 0 }}
          animate={titleInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Platos signature que cuentan una historia
        </motion.p>
      </div>

      {/* Grid */}
      <div
        ref={gridRef}
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 w-full max-w-[1328px]"
      >
        {dishes.map((dish, i) => (
          <motion.article
            key={dish.name}
            className="flex flex-col bg-bg-secondary border border-gold-transparent overflow-hidden group cursor-pointer"
            initial={{ opacity: 0, y: 40 }}
            animate={gridInView ? { opacity: 1, y: 0 } : {}}
            transition={{
              duration: 0.5,
              delay: i * 0.1,
              ease: [0.25, 0.1, 0.25, 1],
            }}
            whileHover={{ y: -6, transition: { duration: 0.3 } }}
          >
            <div className="w-full h-[220px] overflow-hidden">
              <motion.div
                className="w-full h-full bg-cover bg-center"
                style={{ backgroundImage: `url('${dish.image}')`, backgroundColor: '#1a1a1a' }}
                whileHover={{ scale: 1.08 }}
                transition={{ duration: 0.6 }}
              />
            </div>
            <div className="flex flex-col gap-2 p-5">
              <h3 className="font-heading text-xl font-medium text-white">{dish.name}</h3>
              <p className="font-body text-[13px] text-text-secondary leading-[1.5]">{dish.description}</p>
              <span className="font-heading text-xl font-medium text-gold">{dish.price}</span>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
