import { motion } from 'framer-motion';
import SectionHeader from './SectionHeader';
import SkillConstellation3D from './SkillConstellation3D';

const skillCategories = [
  {
    label: 'LANGUAGES',
    items: ['Java', 'Python', 'JavaScript', 'TypeScript', 'C++', 'Kotlin', 'C', 'SQL'],
  },
  {
    label: 'FRONTEND',
    items: ['ReactJS', 'NextJS', 'HTML', 'CSS', 'Tailwind CSS'],
  },
  {
    label: 'BACKEND',
    items: ['Node.js', 'Express.js', 'FastAPI', 'REST APIs', 'tRPC'],
  },
  {
    label: 'DATABASES',
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'Firebase', 'Supabase'],
  },
  {
    label: 'TOOLS',
    items: ['Git/GitHub', 'Linux', 'Docker', 'Clerk', 'Prisma', 'Convex', 'TensorFlow', 'Android Studio'],
  },
  {
    label: 'CORE CONCEPTS',
    items: ['DSA', 'OOPS', 'OS', 'Concurrency', 'Database Systems'],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <SectionHeader
            index="02"
            title="SKILLS"
            subtitle="// TECHNICAL EXPERTISE"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* 3D constellation */}
          <div className="h-[300px] md:h-[400px] border border-border/30 bg-card/30 relative">
            <div className="absolute top-2 left-3 text-[9px] text-muted-foreground tracking-wider">
              // SKILL CONSTELLATION
            </div>
            <SkillConstellation3D />
          </div>

          {/* Skill categories list */}
          <div className="space-y-6">
            {skillCategories.map((cat, i) => (
              <motion.div
                key={cat.label}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
              >
                <div className="text-[10px] text-primary tracking-[0.3em] mb-2">{cat.label}</div>
                <div className="flex flex-wrap gap-1.5">
                  {cat.items.map((item) => (
                    <span
                      key={item}
                      className="text-[10px] font-mono px-2.5 py-1 border border-border/50 text-foreground/70 hover:border-primary/40 hover:text-primary transition-all duration-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}