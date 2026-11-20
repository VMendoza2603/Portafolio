"use client"

import { motion } from "framer-motion"
import { BookOpen, Rocket, Wrench } from "lucide-react"
import { SectionWrapper } from "@/components/shared/SectionWrapper"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { SKILLS } from "@/lib/constants"
import type { SkillLevel } from "@/types/portfolio"

const levels: { id: SkillLevel; title: string; description: string; Icon: typeof Rocket; accent: string }[] = [
  {
    id: "domino",
    title: "Domino",
    description: "Lo uso a diario y puedo liderar su implementación.",
    Icon: Rocket,
    accent: "from-indigo-500 to-violet-500",
  },
  {
    id: "frecuente",
    title: "Uso con frecuencia",
    description: "Lo aplico con soltura en mis proyectos.",
    Icon: Wrench,
    accent: "from-sky-500 to-indigo-500",
  },
  {
    id: "aprendiendo",
    title: "Aprendiendo",
    description: "Lo estoy profundizando en proyectos recientes.",
    Icon: BookOpen,
    accent: "from-emerald-500 to-sky-500",
  },
]

export function SkillsSection() {
  return (
    <SectionWrapper id="skills">
      <SectionHeading eyebrow="Competencias" title="Habilidades" />

      <div className="grid gap-5 md:grid-cols-3">
        {levels.map(({ id, title, description, Icon, accent }, i) => (
          <motion.div
            key={id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className="relative overflow-hidden rounded-2xl border border-white/[0.08] bg-card/60 p-6 backdrop-blur-sm transition-colors hover:border-indigo-400/40"
          >
            <div className={`absolute inset-x-0 top-0 h-px bg-gradient-to-r ${accent}`} />
            <div className={`mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${accent} text-white shadow-lg`}>
              <Icon size={18} />
            </div>
            <h3 className="font-semibold">{title}</h3>
            <p className="mb-5 mt-1 text-sm text-muted-foreground">{description}</p>
            <ul className="flex flex-wrap gap-2">
              {SKILLS.filter((s) => s.level === id).map((skill) => (
                <li
                  key={skill.name}
                  className="rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm"
                >
                  {skill.name}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </SectionWrapper>
  )
}
