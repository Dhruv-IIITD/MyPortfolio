import { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

export default function ProjectCard({ project, index }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onClick={() => setExpanded(!expanded)}
      className="group cursor-pointer border border-border/50 hover:border-primary/30 transition-all duration-500 bg-card/50 backdrop-blur-sm"
    >
      {/* Header bar */}
      <div className="flex items-center justify-between px-4 md:px-6 py-3 border-b border-border/30">
        <div className="flex items-center gap-3">
          <div className="w-1.5 h-1.5 rounded-full bg-primary/60 group-hover:bg-primary transition-colors" />
          <span className="text-[10px] text-muted-foreground tracking-wider">
            MODULE_{String(index + 1).padStart(2, '0')}
          </span>
        </div>
        <span className="text-[10px] text-muted-foreground tracking-wider">{project.date}</span>
      </div>

      {/* Content */}
      <div className="px-4 md:px-6 py-5">
        <div className="flex items-start justify-between gap-4">
          <div className="flex-1">
            <h3 className="text-base md:text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
              {project.title}
            </h3>
            <p className="text-[11px] text-muted-foreground mt-1 leading-relaxed">{project.subtitle}</p>
          </div>
          <div className="flex gap-2">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 border border-border/50 hover:border-primary/50 hover:text-primary transition-all"
              >
                <Github className="w-3.5 h-3.5" />
              </a>
            )}
            {project.website && (
              <a
                href={project.website}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="p-2 border border-primary/30 bg-primary/5 hover:bg-primary hover:text-primary-foreground text-primary transition-all"
              >
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </div>

        {/* Expanded details */}
        <motion.div
          initial={false}
          animate={{ height: expanded ? 'auto' : 0, opacity: expanded ? 1 : 0 }}
          className="overflow-hidden"
        >
          <div className="pt-4 space-y-3">
            {/* Bullet points */}
            <ul className="space-y-2">
              {project.bullets.map((b, i) => (
                <li key={i} className="text-[11px] text-muted-foreground leading-relaxed flex gap-2">
                  <span className="text-primary/50 mt-0.5 shrink-0">›</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>

        {/* Stack tags */}
        <div className="flex flex-wrap gap-1.5 mt-4">
          {project.stack.map((t) => (
            <span
              key={t}
              className="text-[9px] font-mono px-2 py-0.5 border border-primary/20 text-primary/70 tracking-wider"
            >
              {t}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}