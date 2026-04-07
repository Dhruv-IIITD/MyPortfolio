import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const sections = [
  { id: 'core', label: '00 // CORE' },
  { id: 'projects', label: '01 // PROJECTS' },
  { id: 'skills', label: '02 // SKILLS' },
  { id: 'research', label: '03 // RESEARCH EXPERIENCE' },
  { id: 'archive', label: '04 // ARCHIVE' },
  { id: 'footer', label: '05 // SHUTDOWN' },
];

export default function Navigation() {
  const [open, setOpen] = useState(false);

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setOpen(false);
  };

  return (
    <>
      {/* Top bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-8 py-4 bg-background/80 backdrop-blur-md border-b border-border/30">
        <div className="flex items-center gap-3">
          <div className="w-2 h-2 rounded-full bg-primary animate-pulse-glow" />
          <span className="text-xs font-mono text-foreground tracking-widest">DHRUV.SYS</span>
        </div>

        {/* Desktop nav */}
        <div className="hidden md:flex items-center gap-6">
          {sections.slice(0, 5).map((s) => (
            <button
              key={s.id}
              onClick={() => scrollTo(s.id)}
              className="text-[10px] font-mono text-muted-foreground hover:text-primary transition-colors tracking-wider"
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-[10px] font-mono text-primary border border-primary/30 px-3 py-1.5 hover:bg-primary/10 transition-colors"
        >
          {open ? '// CLOSE' : '// MENU'}
        </button>

        {/* Status indicator */}
        <div className="hidden md:flex items-center gap-2 text-[10px] font-mono text-muted-foreground">
          <span>STATUS:</span>
          <span className="text-primary">ONLINE</span>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col items-center justify-center gap-6 md:hidden"
          >
            {sections.map((s, i) => (
              <motion.button
                key={s.id}
                initial={{ opacity: 0, x: -30 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                onClick={() => scrollTo(s.id)}
                className="text-sm font-mono text-muted-foreground hover:text-primary transition-colors tracking-widest"
              >
                {s.label}
              </motion.button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}