import { motion } from 'framer-motion';

export const INDUSTRIAL_EASE = [0.22, 1, 0.36, 1];

export function SectionReveal({
  children,
  className = '',
  delay = 0,
  y = 18,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.5, delay, ease: INDUSTRIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeadingReveal({
  eyebrow,
  heading,
  subtitle,
  align = 'left',
  dark = false,
}) {
  const alignClasses =
    align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.48, ease: INDUSTRIAL_EASE }}
      className={alignClasses}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-xs sm:text-[15px] font-bold tracking-[0.18em] uppercase mb-3.5 ${
            align === 'center' ? 'justify-center' : ''
          } ${dark ? 'text-[#56C7D6]' : 'text-[#0D7A8A]'}`}
        >
          <span
            className={`h-0.5 w-7 rounded-full ${
              dark ? 'bg-[#56C7D6]' : 'bg-[#0D7A8A]'
            }`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2
        className={`text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.1] uppercase ${
          dark ? 'text-white' : 'text-[#073B8C]'
        }`}
      >
        {heading}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-lg sm:text-xl lg:text-[21px] leading-relaxed font-medium ${
            dark ? 'text-white/90' : 'text-[#3B4C63]'
          }`}
        >
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}

export function StaggerGrid({ children, className = '' }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.06 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.05,
          },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 16 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.45, ease: INDUSTRIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
