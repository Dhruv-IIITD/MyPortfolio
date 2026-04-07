import { useState } from 'react';
import SectionHeader from './SectionHeader';
import ProjectCard from './ProjectCard';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, ChevronUp } from 'lucide-react';

const projects = [
  {
    title: 'AI Voice Platform',
    subtitle: 'Text-to-Speech & Voice Cloning System',
    date: 'JAN 2026 — PRESENT',
    github: '#',
    website: '#',
    stack: ['Next.js', 'React', 'tRPC', 'PostgreSQL', 'Prisma', 'Clerk', 'Cloudflare R2', 'Polar'],
    bullets: [
      'Built an AI voice platform that converts text to speech and supports voice cloning using the Chatterbox TTS model.',
      'Developed a Next.js + React full-stack web app with tRPC APIs and an audio player for generating and playing speech.',
      'Implemented user authentication using Clerk and used Prisma + PostgreSQL for data management.',
      'Added usage-based billing using Polar to track speech generation usage.',
    ],
  },
  {
    title: 'AI Coding Agent',
    subtitle: 'Cloud-Based AI-Powered IDE',
    date: 'FEB 2026 — PRESENT',
    github: '#',
    website: '#',
    stack: ['Next.js', 'React', 'TypeScript', 'Convex', 'Inngest', 'CodeMirror 6', 'Claude', 'Gemini', 'Clerk'],
    bullets: [
      'Built a browser-based AI coding environment that provides code suggestions and natural language code editing.',
      'Developed a web code editor using CodeMirror 6 with syntax highlighting, file explorer, and multi-file project support.',
      'Implemented a real-time backend using Convex and Inngest to manage projects, files, and background AI tasks.',
      'Integrated Claude / Gemini APIs to provide AI-powered code suggestions and chat-based coding assistance.',
    ],
  },
  {
    title: 'SiteBuilder – AI-Powered Website Builder',
    subtitle: 'Full-Stack AI-Powered Website Builder',
    date: 'DEC 2025 — PRESENT',
    github: '#',
    website: '#',
    stack: ['React', 'TypeScript', 'Node.js', 'PostgreSQL', 'Stripe', 'Vercel', 'Render', 'Neon'],
    bullets: [
      'Built a full-stack AI-powered website builder that generates websites from natural language prompts.',
      'Implemented a token-based monetization system with Stripe payments and webhooks for secure usage control.',
      'Developed a responsive React + TypeScript frontend with real-time previews and integrated user authentication.',
      'Designed a scalable Node.js backend with PostgreSQL (Neon), supporting AI workflows, HTML/CSS export, and deployment via Vercel and Render.',
    ],
  },
  {
    title: 'Quill Runtime – Work Stealing Scheduler',
    subtitle: 'Lightweight Task-Parallel Runtime System',
    date: 'JAN 2025 — MAR 2025',
    github: '#',
    stack: ['C++', 'Concurrency', 'Work Stealing', 'Scheduling', 'Thread Pool'],
    bullets: [
      'Implemented a lightweight task-parallel runtime system named Quill using the work stealing scheduling technique.',
      'Designed a scalable thread pool architecture with lock-based deques for efficient task distribution and load balancing across worker threads.',
      'Explored parallel scheduling strategies and optimized execution performance through improved concurrency control mechanisms.',
    ],
  },
  {
    title: 'Clouda – Cloud Storage & Backup Android App',
    subtitle: 'Secure Cloud Storage & Data Backup App',
    date: 'JAN 2025 — APR 2025',
    github: '#',
    stack: ['Kotlin', 'Jetpack Compose', 'WorkManager', 'Supabase Storage', 'Firebase Auth', 'Android'],
    bullets: [
      'Developed a secure cloud storage and data backup Android application using Kotlin and Jetpack Compose, inspired by Google Drive–like functionality.',
      'Implemented automatic background backups using WorkManager, ensuring reliable file synchronization under varying battery, network, and system constraints.',
      'Integrated Supabase Storage for file uploads/downloads and Firebase Authentication (Google Sign-In) for secure user management.',
      'Enabled advanced file management capabilities including upload, download, rename, delete, search, sort, and share with real-time metadata synchronization.',
    ],
  },
  {
    title: 'Angry Bird Game – Java (LibGDX)',
    subtitle: '2D Physics-Based Game',
    date: 'AUG 2024 — NOV 2024',
    github: '#',
    stack: ['Java', 'LibGDX', 'Physics Engine', 'JUnit', 'Projectile Motion'],
    bullets: [
      'Developed a 2D physics-based Angry Birds clone using LibGDX, implementing projectile motion, collision detection, and entity health systems.',
      'Modeled dynamic interactions between birds, pigs, and multi-material structures (stone, wood, ice) with impulse-based physics and angular damping.',
      'Implemented gameplay mechanics including power abilities, level progression, and sandbox level creation.',
      'Built game-state serialization for save/load functionality and created JUnit tests to validate core gameplay logic.',
    ],
  },
];

export default function ProjectsSection() {
  const [showAll, setShowAll] = useState(false);
  const featuredProjects = projects.slice(0, 3);
  const additionalProjects = projects.slice(3);

  return (
    <section id="projects" className="py-24 md:py-32">
      <div className="max-w-5xl mx-auto px-4 md:px-8">
        <SectionHeader
            index="01"
            title="PROJECTS"
            subtitle="// FULL-STACK & AI APPLICATIONS"
        />
        <div className="space-y-4">
          {featuredProjects.map((p, i) => (
            <ProjectCard key={p.title} project={p} index={i} />
          ))}

          <AnimatePresence>
            {showAll && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-4 overflow-hidden"
              >
                {additionalProjects.map((p, i) => (
                  <ProjectCard 
                    key={p.title} 
                    project={p} 
                    index={i + featuredProjects.length} 
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>

          <div className="pt-8 flex justify-center">
            <button
              onClick={() => setShowAll(!showAll)}
              className="flex items-center gap-2 px-6 py-2 border border-primary/20 bg-primary/5 hover:bg-primary/10 text-primary transition-all text-xs tracking-[0.2em] font-mono group"
            >
              {showAll ? (
                <>
                  <span className="group-hover:translate-y-[-2px] transition-transform">RETRACT_LIST</span>
                  <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  <span className="group-hover:translate-y-[2px] transition-transform">EXPAND_FULL_MATRIX</span>
                  <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
