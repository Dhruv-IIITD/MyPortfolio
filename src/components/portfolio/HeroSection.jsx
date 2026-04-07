import { motion } from 'framer-motion';
import NeuralCore3D from './NeuralCore3D';

export default function HeroSection() {
  return (
    <section id="core" className="relative min-h-screen flex items-center overflow-hidden pt-16">
      {/* 3D Neural Core */}
      <div className="absolute inset-0 flex items-center justify-center opacity-60 md:opacity-80">
        <div className="w-full h-full max-w-3xl max-h-3xl">
          <NeuralCore3D />
        </div>
      </div>

      {/* Content overlay */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-4 md:px-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left spec sheet */}
        <motion.div
          initial={{ opacity: 0, x: -40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="md:col-span-4 space-y-6"
        >
          <div className="space-y-1">
            <p className="text-[10px] text-muted-foreground tracking-[0.3em]">IDENTIFICATION</p>
            <h1 className="text-3xl md:text-5xl font-bold text-foreground leading-none tracking-tight">
              DHRUV
            </h1>
            <h1 className="text-3xl md:text-5xl font-bold text-primary leading-none tracking-tight">
              SHARMA
            </h1>
          </div>

          <div className="space-y-2 border-l border-primary/30 pl-4">
            {/* <div className="text-[10px] text-muted-foreground tracking-wider">
              <span className="text-primary">ROLL:</span> 2022171
            </div> */}
            <div className="text-[10px] text-muted-foreground tracking-wider">
              <span className="text-primary">INSTITUTION:</span> IIIT DELHI
            </div>
            <div className="text-[10px] text-muted-foreground tracking-wider">
              <span className="text-primary">PROGRAM:</span> B.TECH EVE
            </div>
            <div className="text-[10px] text-muted-foreground tracking-wider">
              <span className="text-primary">College Mail:</span> dhruv22171@iiitd.ac.in
            </div>
            <div className="text-[10px] text-muted-foreground tracking-wider">
              <span className="text-primary"> Personal Mail:</span> dhruv1412sharma@gmail.com
            </div>
          </div>
        </motion.div>

        {/* Center - Title */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="md:col-span-4 text-center hidden md:block"
        >
          {/* <div className="text-[10px] text-primary/40 tracking-[0.5em] mb-4">
            // NEURAL CORE ACTIVE
          </div> */}
        </motion.div>

        {/* Right spec sheet */}
        <motion.div
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="md:col-span-4 space-y-6 md:text-right"
        >
          <div className="space-y-1">
            <p className="text-[10px] text-muted-foreground tracking-[0.3em]">CLASSIFICATION</p>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Full-Stack Developer
            </p>
            <p className="text-sm text-foreground/80 leading-relaxed">
              AI / ML Engineer
            </p>
            <p className="text-sm text-foreground/80 leading-relaxed">
              Electronics & VLSI
            </p>
          </div>

          <div className="flex flex-wrap gap-2 md:justify-end">
            {[
              { label: 'GitHub', href: 'https://github.com/dhruvsharma' },
              { label: 'LinkedIn', href: 'https://linkedin.com/in/dhruvsharma' },
              { label: 'Codeforces', href: 'https://codeforces.com/profile/dhruvsharma' },
            ].map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[10px] font-mono border border-primary/30 px-3 py-1.5 text-primary hover:bg-primary hover:text-primary-foreground transition-all duration-300 tracking-wider"
              >
                {link.label.toUpperCase()}
              </a>
            ))}
          </div>

          <a
            href="mailto:dhruv1412sharma@gmail.com"
            className="text-[10px] text-muted-foreground hover:text-primary transition-colors block tracking-wider"
          >
            Mail: dhruv1412sharma@gmail.com
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[9px] text-muted-foreground tracking-[0.5em]">SCROLL</span>
        <div className="w-px h-8 bg-gradient-to-b from-primary/50 to-transparent" />
      </motion.div>
    </section>
  );
}