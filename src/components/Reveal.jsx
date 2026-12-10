import { motion } from 'framer-motion';

export const INDUSTRIAL_EASE = [0.16, 1, 0.3, 1];

export function SectionReveal({
  children,
  className = '',
  delay = 0,
  y = 14,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08 }}
      transition={{ duration: 0.78, delay, ease: INDUSTRIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function HeadingReveal({
  eyebrow,
  heading,
  headingAccent,
  headingMain,
  subtitle,
  align = 'left',
  dark = false,
}) {
  const alignClasses =
    align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-2xl';

  let accentText = headingAccent;
  let mainText = headingMain;
  if ((!accentText || !mainText) && heading) {
    const words = heading.trim().split(/\s+/);
    accentText = words[0] || '';
    mainText = words.slice(1).join(' ');
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.72, ease: INDUSTRIAL_EASE }}
      className={alignClasses}
    >
      {eyebrow && (
        <div
          className={`inline-flex items-center gap-2.5 text-xs sm:text-[15px] font-bold tracking-[0.18em] uppercase mb-3.5 ${
            align === 'center' ? 'justify-center' : ''
          } ${dark ? 'text-[#56C7D6]' : 'text-[#16865B]'}`}
        >
          <span
            className={`h-0.5 w-7 rounded-full ${
              dark ? 'bg-[#56C7D6]' : 'bg-[#16865B]'
            }`}
            aria-hidden="true"
          />
          <span>{eyebrow}</span>
        </div>
      )}
      <h2 className="text-3xl sm:text-5xl lg:text-[54px] font-bold tracking-tight leading-[1.1] uppercase">
        {accentText && (
          <span className={dark ? 'text-[#6EE7B7]' : 'text-[#16865B]'}>
            {accentText}{' '}
          </span>
        )}
        <span className={dark ? 'text-white' : 'text-[#123B68]'}>
          {mainText}
        </span>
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
      viewport={{ once: true, amount: 0.05 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: 0.065,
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
        hidden: { opacity: 0, y: 14 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.65, ease: INDUSTRIAL_EASE },
        },
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
