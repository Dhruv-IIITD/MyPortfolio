import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';

const research = [
  {
    title: 'Real-Time Gesture-to-Text and Speech System',
    type: 'B.TECH PROJECT',
    date: 'MAY 2025 — PRESENT',
    guide: 'Prof. Anuj Grover',
    team: 'Manan, Dhruv',
    grade: 'CGPA: 9.0',
    bullets: [
      'Designed a real-time assistive gesture recognition system converting hand gestures into text and speech using MediaPipe hand landmarks.',
      'Trained a Dense Neural Network classifier on 42-dimensional landmark features to recognize 26 alphabets and control gestures with ~94% accuracy.',
      'Developed a wireless vision pipeline using ESP32-CAM to stream real-time MJPEG video over WiFi to a host system for inference.',
      'Built a multithreaded Python GUI (Tkinter + OpenCV) for live visualization, sentence formation, and text-to-speech output with ~200ms latency.',
    ],
  },
  {
    title: 'IP on Runtime Systems',
    type: 'INDEPENDENT PROJECT',
    date: 'JAN 2025 — APR 2025',
    guide: 'Prof. Vivek Kumar',
    team: null,
    grade: null,
    bullets: [
      'Implemented a function-level CPU utilization profiler similar to perf record, enabling per-function CPU usage analysis within the Mako Runtime System.',
      'Designed and integrated support for custom sensors including SelfWatts and HWPC sensors to monitor power utilization using cgroups v2.',
      'Bridged performance profiling with energy efficiency analysis in heterogeneous runtime environments.',
    ],
  },
];

export default function ResearchSection() {
  return (
    <section id="research" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <SectionHeader
            index="03"
            title="RESEARCH EXPERIENCE"
            subtitle="// ACADEMIC PROJECTS & INDEPENDENT STUDY"
        />
        <div className="space-y-6">
          {research.map((r, i) => (
            <motion.div
              key={r.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="border border-border/50 bg-card/30 backdrop-blur-sm"
            >
              {/* Header */}
              <div className="flex flex-col md:flex-row md:items-center justify-between px-4 md:px-6 py-3 border-b border-border/30 gap-2">
                <div className="flex items-center gap-3">
                  <div className="w-1.5 h-1.5 bg-primary" />
                  <span className="text-[10px] text-primary tracking-[0.3em]">{r.type}</span>
                </div>
                <div className="flex items-center gap-4">
                  {r.grade && (
                    <span className="text-[10px] text-primary font-semibold tracking-wider">{r.grade}</span>
                  )}
                  <span className="text-[10px] text-muted-foreground tracking-wider">{r.date}</span>
                </div>
              </div>

              {/* Body */}
              <div className="px-4 md:px-6 py-5">
                <h3 className="text-base md:text-lg font-semibold text-foreground mb-1">{r.title}</h3>
                <div className="flex flex-wrap gap-4 mb-4">
                  <span className="text-[10px] text-muted-foreground">
                    <span className="text-primary/60">GUIDE:</span> {r.guide}
                  </span>
                  {r.team && (
                    <span className="text-[10px] text-muted-foreground">
                      <span className="text-primary/60">TEAM:</span> {r.team}
                    </span>
                  )}
                </div>

                <ul className="space-y-2">
                  {r.bullets.map((b, j) => (
                    <li key={j} className="text-[11px] text-muted-foreground leading-relaxed flex gap-2">
                      <span className="text-primary/40 mt-0.5 shrink-0">›</span>
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}