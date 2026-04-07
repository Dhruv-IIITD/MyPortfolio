import { motion } from 'framer-motion';

export default function SectionHeader({ index, title, subtitle }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-100px' }}
      transition={{ duration: 0.6 }}
      className="mb-12 md:mb-16"
    >
      <div className="flex items-center gap-4 mb-2">
        <span className="text-primary text-[10px] tracking-[0.5em]">{index}</span>
        <div className="flex-1 h-px bg-border" />
      </div>
      <h2 className="text-2xl md:text-4xl font-bold text-foreground tracking-tight">{title}</h2>
      {subtitle && (
        <p className="text-xs text-muted-foreground mt-2 tracking-wider">{subtitle}</p>
      )}
    </motion.div>
  );
}