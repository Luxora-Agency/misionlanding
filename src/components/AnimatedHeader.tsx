import { motion, useMotionValueEvent, useScroll, AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const navLinks = [
  { href: '#inicio', label: 'Inicio' },
  { href: '/carta', label: 'Carta' },
  { href: '#experiencia', label: 'Experiencia' },
  { href: '#reservas', label: 'Reservas' },
  { href: '#contacto', label: 'Contacto' },
];

export default function AnimatedHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setIsScrolled(latest > 50);
  });

  return (
    <>
      <motion.header
        className={`w-full flex items-center justify-between px-6 md:px-14 py-5 fixed top-0 left-0 z-50 transition-colors duration-300 ${
          isScrolled ? 'bg-bg-primary/90 backdrop-blur-md border-b border-border/50' : ''
        }`}
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
      >
        <motion.a
          href="/"
          className="font-heading text-2xl font-semibold text-gold tracking-[3px]"
          whileHover={{ scale: 1.05 }}
          transition={{ type: 'spring', stiffness: 400 }}
        >
          MISIÓN
        </motion.a>

        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.href}
              href={link.href}
              className="font-body text-sm font-medium text-white hover:text-gold transition-colors relative"
              initial={{ y: -20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4, delay: 0.1 + i * 0.06 }}
              whileHover="hover"
            >
              {link.label}
              <motion.span
                className="absolute -bottom-1 left-0 h-px bg-gold"
                initial={{ width: '0%' }}
                variants={{ hover: { width: '100%' } }}
                transition={{ duration: 0.3 }}
              />
            </motion.a>
          ))}
        </nav>

        <motion.a
          href="#reservas"
          className="hidden md:flex items-center justify-center bg-gold text-bg-primary font-body text-sm font-medium px-6 py-3 hover:bg-gold-light transition-colors"
          initial={{ y: -20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.4, delay: 0.4 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
        >
          Reservar Mesa
        </motion.a>

        {/* Mobile menu button */}
        <motion.button
          className="md:hidden text-white relative w-6 h-5 flex flex-col justify-between"
          onClick={() => setMobileOpen(true)}
          aria-label="Abrir menú"
          whileTap={{ scale: 0.9 }}
        >
          <motion.span className="w-full h-0.5 bg-white block" />
          <motion.span className="w-full h-0.5 bg-white block" />
          <motion.span className="w-3/4 h-0.5 bg-gold block" />
        </motion.button>
      </motion.header>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="fixed inset-0 bg-bg-primary/98 backdrop-blur-xl z-[100] flex flex-col items-center justify-center gap-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.button
              className="absolute top-6 right-6 text-white"
              onClick={() => setMobileOpen(false)}
              aria-label="Cerrar menú"
              whileTap={{ scale: 0.9 }}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </motion.button>

            {navLinks.map((link, i) => (
              <motion.a
                key={link.href}
                href={link.href}
                className="font-heading text-2xl text-white hover:text-gold transition-colors"
                onClick={() => setMobileOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, delay: i * 0.08 }}
              >
                {link.label}
              </motion.a>
            ))}

            <motion.a
              href="#reservas"
              className="bg-gold text-bg-primary font-body text-sm font-medium px-8 py-3 mt-4"
              onClick={() => setMobileOpen(false)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.5 }}
              whileTap={{ scale: 0.97 }}
            >
              Reservar Mesa
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
