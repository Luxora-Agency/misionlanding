import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const navItems = ['Inicio', 'Nuestra Carta', 'La Experiencia', 'Reservas', 'Contacto'];
const navHrefs = ['#inicio', '/carta', '#experiencia', '#reservas', '#contacto'];
const horarios = ['Lun - Jue: 12:00 - 23:00', 'Vie - Sáb: 12:00 - 00:00', 'Domingo: 12:00 - 22:00'];

export default function AnimatedFooter() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.25, 0.1, 0.25, 1] } },
  };

  return (
    <footer id="contacto" ref={ref} className="w-full px-6 md:px-14 py-12 flex flex-col gap-10">
      {/* Top Divider */}
      <motion.div
        className="w-full h-px bg-border"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, ease: [0.33, 1, 0.68, 1] }}
      />

      {/* Footer Main Content */}
      <motion.div
        className="flex flex-col md:flex-row justify-between gap-12 w-full max-w-[1328px] mx-auto"
        variants={containerVariants}
        initial="hidden"
        animate={isInView ? 'visible' : 'hidden'}
      >
        {/* Brand Column */}
        <motion.div className="flex flex-col gap-5 w-full md:w-[320px]" variants={itemVariants}>
          <span className="font-heading text-[28px] font-semibold text-gold tracking-[3px]">MISIÓN</span>
          <p className="font-body text-sm text-text-secondary leading-[1.6] max-w-[300px]">
            Cocina Nikkei de autor en el corazón de la ciudad. Una fusión de tradiciones centenarias que da vida a sabores únicos.
          </p>
          <div className="flex items-center gap-4">
            {['instagram', 'facebook', 'twitter'].map((social) => (
              <motion.a
                key={social}
                href="#"
                aria-label={social}
                className="text-text-secondary hover:text-gold transition-colors"
                whileHover={{ scale: 1.2, y: -2 }}
                whileTap={{ scale: 0.9 }}
              >
                <SocialIcon name={social} />
              </motion.a>
            ))}
          </div>
        </motion.div>

        {/* Navigation Column */}
        <motion.div className="flex flex-col gap-4" variants={itemVariants}>
          <span className="font-body text-xs font-medium text-gold tracking-[2px]">NAVEGACIÓN</span>
          {navItems.map((item, i) => (
            <motion.a
              key={item}
              href={navHrefs[i]}
              className="font-body text-sm text-text-secondary hover:text-gold transition-colors"
              whileHover={{ x: 4 }}
              transition={{ type: 'spring', stiffness: 300 }}
            >
              {item}
            </motion.a>
          ))}
        </motion.div>

        {/* Schedule Column */}
        <motion.div className="flex flex-col gap-4" variants={itemVariants}>
          <span className="font-body text-xs font-medium text-gold tracking-[2px]">HORARIOS</span>
          {horarios.map((h) => (
            <span key={h} className="font-body text-sm text-text-secondary">{h}</span>
          ))}
        </motion.div>

        {/* Contact Column */}
        <motion.div className="flex flex-col gap-4" variants={itemVariants}>
          <span className="font-body text-xs font-medium text-gold tracking-[2px]">CONTACTO</span>
          <ContactRow icon="map-pin" text="Av. La Mar 1289, Miraflores" />
          <ContactRow icon="phone" text="+51 1 234 5678" />
          <ContactRow icon="mail" text="reservas@misionrestaurante.com" />
        </motion.div>
      </motion.div>

      {/* Bottom Divider */}
      <motion.div
        className="w-full h-px bg-border"
        initial={{ scaleX: 0 }}
        animate={isInView ? { scaleX: 1 } : {}}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.33, 1, 0.68, 1] }}
      />

      {/* Bottom Row */}
      <motion.div
        className="flex flex-col sm:flex-row items-center justify-between w-full max-w-[1328px] mx-auto gap-4"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 0.5, delay: 0.6 }}
      >
        <span className="font-body text-xs text-text-tertiary">
          &copy; 2026 Misión Restaurante. Todos los derechos reservados.
        </span>
        <div className="flex items-center gap-6">
          <a href="#" className="font-body text-xs text-text-tertiary hover:text-gold transition-colors">Política de Privacidad</a>
          <a href="#" className="font-body text-xs text-text-tertiary hover:text-gold transition-colors">Términos de Servicio</a>
        </div>
      </motion.div>
    </footer>
  );
}

function ContactRow({ icon, text }: { icon: string; text: string }) {
  const icons: Record<string, JSX.Element> = {
    'map-pin': (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
    ),
    phone: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
    ),
    mail: (
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#D4AF37" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
    ),
  };

  return (
    <div className="flex items-center gap-2.5">
      {icons[icon]}
      <span className="font-body text-sm text-text-secondary">{text}</span>
    </div>
  );
}

function SocialIcon({ name }: { name: string }) {
  const icons: Record<string, JSX.Element> = {
    instagram: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
    ),
    facebook: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
    ),
    twitter: (
      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"/></svg>
    ),
  };
  return icons[name] || null;
}
