import { motion } from 'framer-motion'

export default function SectionHeading({ title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5 }}
      className="mb-8 md:mb-12"
    >
      <h2 className="font-display text-2xl md:text-3xl lg:text-4xl font-bold mb-2 md:mb-3">
        {title}
      </h2>
      {subtitle && (
        <p className="text-sm md:text-base" style={{ color: 'var(--color-text-muted)' }}>
          {subtitle}
        </p>
      )}
      <div
        className="mt-4 h-[2px] w-16"
        style={{ background: 'var(--color-accent)' }}
      />
    </motion.div>
  )
}
