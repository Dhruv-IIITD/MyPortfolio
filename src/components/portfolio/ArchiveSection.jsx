import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const archiveEntries = [
  {
    timestamp: '2022.08',
    label: 'INIT',
    content: 'Joined IIIT Delhi — B.Tech Electronics & VLSI Engineering',
  },
  {
    timestamp: '2022-26',
    label: 'COURSEWORK',
    content: 'DSA, Operating Systems, Computer Organization, Linear Algebra, Digital Logic Design',
  },
  {
    timestamp: '2025.01',
    label: 'RESEARCH',
    content: 'Independent Project on Runtime Systems under Prof. Vivek Kumar — CPU Profiler & Power Sensors',
  },
  {
    timestamp: '2025.05',
    label: 'BTP',
    content: 'B.Tech Project under Prof. Anuj Grover — Gesture-to-Text System, CGPA: 9.0',
  },
  {
    timestamp: '---',
    label: 'CP',
    content: 'Codeforces Specialist (Max: 1464) • CodeChef Rating: 1663 • 500+ Problems Solved',
    highlight: true,
  },
  {
    timestamp: '---',
    label: 'HOBBY',
    content: 'Competitive Programming • Chess • Puzzle-Solving',
  },
];

export default function ArchiveSection() {
  return (
    <section id="archive" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <SectionHeader
          index="04"
          title="SYSTEM LOG"
          subtitle="// EDUCATION & ACHIEVEMENTS ARCHIVE"
        />

        <div className="border border-border/30 bg-card/20 backdrop-blur-sm font-mono">
          {/* Terminal header */}
          <div className="flex items-center gap-2 px-4 py-2 border-b border-border/30 bg-card/40">
            <div className="w-2 h-2 rounded-full bg-destructive/60" />
            <div className="w-2 h-2 rounded-full bg-primary/40" />
            <div className="w-2 h-2 rounded-full bg-primary/60" />
            <span className="text-[9px] text-muted-foreground ml-2 tracking-wider">dhruv@iiitd:~/archive</span>
          </div>

          {/* Log entries */}
          <div className="divide-y divide-border/20">
            {archiveEntries.map((entry, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="flex gap-3 md:gap-6 px-4 py-3 hover:bg-primary/[0.02] transition-colors group"
              >
                <span className="text-[10px] text-muted-foreground shrink-0 w-16 md:w-20 pt-0.5">
                  {entry.timestamp}
                </span>
                <span className="text-[10px] text-primary/60 shrink-0 w-20 md:w-24 pt-0.5 tracking-wider">
                  [{entry.label}]
                </span>
                <span className={`text-[11px] leading-relaxed ${entry.highlight ? 'text-primary' : 'text-foreground/70'}`}>
                  {entry.content}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Terminal prompt */}
          <div className="px-4 py-3 border-t border-border/30">
            <span className="text-[10px] text-primary/40">dhruv@iiitd:~$</span>
            <span className="text-[10px] text-foreground/30 ml-2 animate-pulse-glow">▊</span>
          </div>
        </div>
      </div>
    </section>
  );
}