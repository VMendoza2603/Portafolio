"use client"

import type { Ref } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { ArrowUpRight, GitFork, Sparkles, Star } from "lucide-react"
import type { MergedProject } from "@/types/project"
import { cn } from "@/lib/utils"

function GithubIcon({ size }: { size?: number }) {
  return (
    <svg width={size || 14} height={size || 14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  )
}

interface ProjectCardProps {
  project: MergedProject
  index: number
  ref?: Ref<HTMLDivElement>
}

// Colores de lenguajes al estilo de GitHub
const languageColors: Record<string, string> = {
  TypeScript: "#3178c6",
  JavaScript: "#f1e05a",
  Python: "#3572A5",
  HTML: "#e34c26",
  HTML5: "#e34c26",
  CSS: "#663399",
  CSS3: "#663399",
  SCSS: "#c6538c",
  Vue: "#41b883",
  "Vue.js": "#41b883",
  PHP: "#4F5D95",
  Java: "#b07219",
  "C#": "#178600",
  Dockerfile: "#384d54",
  Docker: "#384d54",
  Shell: "#89e051",
  React: "#61dafb",
  "Node.js": "#3c873a",
  GraphQL: "#e10098",
  MongoDB: "#13aa52",
  Django: "#0c4b33",
  Blade: "#f7523f",
}

const fallbackColors = ["#818cf8", "#a78bfa", "#f472b6", "#38bdf8", "#34d399"]

function colorFor(lang: string, i: number) {
  return languageColors[lang] ?? fallbackColors[i % fallbackColors.length]
}

const statusStyles: Record<string, { dot: string; label: string }> = {
  completado: { dot: "bg-emerald-400", label: "Completado" },
  "en desarrollo": { dot: "bg-amber-400 animate-pulse", label: "En desarrollo" },
  "en pausa": { dot: "bg-zinc-500", label: "En pausa" },
}

function prettifyName(name: string) {
  return name.replace(/[-_]+/g, " ").trim()
}

function getLanguageBreakdown(project: MergedProject) {
  const entries = Object.entries(project.languages)
  const total = entries.reduce((sum, [, bytes]) => sum + bytes, 0)

  if (total > 0) {
    return entries
      .sort((a, b) => b[1] - a[1])
      .slice(0, 4)
      .map(([name, bytes], i) => ({ name, pct: (bytes / total) * 100, color: colorFor(name, i) }))
  }

  const names = project.topics.length > 0 ? project.topics : project.language ? [project.language] : []
  return names.slice(0, 4).map((name, i, arr) => ({ name, pct: 100 / arr.length, color: colorFor(name, i) }))
}

export function ProjectCard({ project, index, ref }: ProjectCardProps) {
  const languages = getLanguageBreakdown(project)
  const accent = languages[0]?.color ?? "#818cf8"
  const status = statusStyles[project.status]
  const cover = project.images[0]

  return (
    <motion.div
      ref={ref}
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, delay: index * 0.06 }}
      className="h-full"
    >
      <article
        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-card/60 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-indigo-400/40 hover:shadow-2xl hover:shadow-indigo-500/10"
      >
        {/* Cabecera visual */}
        <div className="relative h-36 overflow-hidden border-b border-white/[0.06]">
          {cover ? (
            <>
              <Image
                src={cover}
                alt={`Captura de ${project.title ?? prettifyName(project.name)}`}
                fill
                sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
                className="object-cover object-top transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-card via-card/20 to-black/30" />
            </>
          ) : (
            <>
            <div
              className="absolute inset-0 opacity-60 transition-opacity duration-500 group-hover:opacity-90"
              style={{
                background: `radial-gradient(120% 120% at 0% 0%, ${accent}55 0%, transparent 55%), radial-gradient(120% 120% at 100% 100%, #8b5cf640 0%, transparent 60%)`,
              }}
            />
            <div
              className="absolute inset-0 opacity-[0.15] [mask-image:linear-gradient(to_bottom,black,transparent)]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
                backgroundSize: "22px 22px",
              }}
            />
            <span className="absolute bottom-2 right-4 select-none font-mono text-6xl font-bold leading-none text-white/[0.07] transition-colors duration-300 group-hover:text-white/[0.12]">
              {String(index + 1).padStart(2, "0")}
            </span>
            </>
          )}

          <div className="absolute left-5 top-5 flex items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-black/40 text-white/90 shadow-lg backdrop-blur-md">
              <GithubIcon size={20} />
            </div>
            {project.featured && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/30 bg-amber-400/10 px-2.5 py-1 text-[11px] font-medium text-amber-200 backdrop-blur-md">
                <Sparkles size={11} />
                Destacado
              </span>
            )}
          </div>

          <a
            href={project.html_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Abrir ${project.name} en GitHub`}
            className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-black/30 text-white/70 backdrop-blur-md transition-all duration-300 hover:bg-white hover:text-black group-hover:rotate-45"
          >
            <ArrowUpRight size={16} />
          </a>
        </div>

        {/* Contenido */}
        <div className="flex flex-1 flex-col p-5">
          <div className="mb-2 flex items-center gap-2 text-[11px] font-medium uppercase tracking-wider text-muted-foreground">
            <span>{project.category}</span>
            {status && (
              <>
                <span className="text-white/20">•</span>
                <span className="inline-flex items-center gap-1.5 normal-case tracking-normal">
                  <span className={cn("h-1.5 w-1.5 rounded-full", status.dot)} />
                  {status.label}
                </span>
              </>
            )}
          </div>

          <h3 className="mb-2 text-lg font-semibold leading-snug tracking-tight transition-colors group-hover:text-indigo-200">
            {project.title ?? prettifyName(project.name)}
          </h3>

          <p className="mb-5 line-clamp-3 text-sm leading-relaxed text-muted-foreground">
            {project.description}
          </p>

          <div className="mt-auto space-y-4">
            {languages.length > 0 && (
              <div className="space-y-2.5">
                <div className="flex h-1.5 w-full overflow-hidden rounded-full bg-white/5">
                  {languages.map((lang) => (
                    <span
                      key={lang.name}
                      className="h-full first:rounded-l-full last:rounded-r-full"
                      style={{ width: `${lang.pct}%`, backgroundColor: lang.color }}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-x-3 gap-y-1">
                  {languages.map((lang) => (
                    <span key={lang.name} className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                      <span className="h-2 w-2 rounded-full" style={{ backgroundColor: lang.color }} />
                      {lang.name}
                    </span>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-between border-t border-white/[0.06] pt-4">
              <div className="flex items-center gap-3 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-1">
                  <Star size={13} />
                  {project.stargazers_count}
                </span>
                <span className="inline-flex items-center gap-1">
                  <GitFork size={13} />
                  {project.forks_count}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <a
                  href={project.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  <GithubIcon />
                  Código
                </a>
                {project.homepage && (
                  <a
                    href={project.homepage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full bg-indigo-500/15 px-2.5 py-1 text-xs font-medium text-indigo-200 transition-colors hover:bg-indigo-500/30"
                  >
                    Demo
                    <ArrowUpRight size={12} />
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </article>
    </motion.div>
  )
}
