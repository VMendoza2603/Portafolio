"use client"

import { useState, useMemo } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"
import { SectionWrapper } from "@/components/shared/SectionWrapper"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { ProjectCard } from "@/components/shared/ProjectCard"
import { FilterBar } from "@/components/shared/FilterBar"
import { SITE } from "@/lib/constants"
import type { MergedProject, ProjectCategory } from "@/types/project"

const MAX_PROJECTS = 6

interface ProjectsProps {
  projects: MergedProject[]
}

export function Projects({ projects }: ProjectsProps) {
  const [category, setCategory] = useState<ProjectCategory | "all">("all")

  const categories = useMemo(() => {
    const cats = new Set<ProjectCategory>()
    projects.forEach((p) => cats.add(p.category))
    return Array.from(cats)
  }, [projects])

  // projects ya viene ordenado: destacados primero, luego los más recientes
  const visible = useMemo(() => {
    const filtered = category === "all" ? projects : projects.filter((p) => p.category === category)
    return filtered.slice(0, MAX_PROJECTS)
  }, [projects, category])

  return (
    <SectionWrapper id="projects">
      <SectionHeading
        eyebrow="Portafolio"
        title="Proyectos seleccionados"
        description="Una muestra de lo que he construido, sincronizada directamente desde mi GitHub."
      />

      <div className="mb-10">
        <FilterBar
          categories={categories}
          activeCategory={category}
          onCategoryChange={(cat) => setCategory(cat as ProjectCategory | "all")}
        />
      </div>

      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout">
          {visible.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </AnimatePresence>
      </motion.div>

      {visible.length === 0 && (
        <p className="mt-12 text-center text-muted-foreground">
          No hay proyectos en esta categoría.
        </p>
      )}

      <div className="mt-14 flex flex-col items-center gap-3 text-center">
        <p className="text-sm text-muted-foreground">
          Mostrando {visible.length} de {projects.length} repositorios
        </p>
        <a
          href={`${SITE.github}?tab=repositories`}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-2 rounded-full border border-indigo-400/30 bg-indigo-500/10 px-6 py-2.5 text-sm font-medium text-indigo-200 transition-all hover:border-indigo-400/60 hover:bg-indigo-500/20 hover:text-white"
        >
          Ver todos en GitHub
          <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </a>
      </div>
    </SectionWrapper>
  )
}
