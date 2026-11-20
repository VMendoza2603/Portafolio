"use client"

import type { IconType } from "react-icons"
import { motion } from "framer-motion"
import {
  SiAngular,
  SiBootstrap,
  SiCss,
  SiDjango,
  SiDocker,
  SiExpress,
  SiGit,
  SiGithub,
  SiGraphql,
  SiHtml5,
  SiJavascript,
  SiJira,
  SiLaravel,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiPhp,
  SiPostgresql,
  SiPython,
  SiReact,
  SiTailwindcss,
  SiTypescript,
  SiVuedotjs,
} from "react-icons/si"
import { DiMsqlServer } from "react-icons/di"
import { SectionWrapper } from "@/components/shared/SectionWrapper"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { TECH_STACK } from "@/lib/constants"

// Logo y color de marca de cada tecnología
const icons: Record<string, { Icon: IconType; color: string }> = {
  SiReact: { Icon: SiReact, color: "#61dafb" },
  SiNextdotjs: { Icon: SiNextdotjs, color: "#ffffff" },
  SiAngular: { Icon: SiAngular, color: "#dd0031" },
  SiVuedotjs: { Icon: SiVuedotjs, color: "#41b883" },
  SiJavascript: { Icon: SiJavascript, color: "#f7df1e" },
  SiTypescript: { Icon: SiTypescript, color: "#3178c6" },
  SiHtml5: { Icon: SiHtml5, color: "#e34f26" },
  SiCss3: { Icon: SiCss, color: "#663399" },
  SiBootstrap: { Icon: SiBootstrap, color: "#7952b3" },
  SiTailwindcss: { Icon: SiTailwindcss, color: "#06b6d4" },
  SiNodedotjs: { Icon: SiNodedotjs, color: "#5fa04e" },
  SiExpress: { Icon: SiExpress, color: "#ffffff" },
  SiPhp: { Icon: SiPhp, color: "#777bb4" },
  SiLaravel: { Icon: SiLaravel, color: "#ff2d20" },
  SiPython: { Icon: SiPython, color: "#3776ab" },
  SiDjango: { Icon: SiDjango, color: "#44b78b" },
  SiGraphql: { Icon: SiGraphql, color: "#e10098" },
  SiMicrosoftsqlserver: { Icon: DiMsqlServer, color: "#cc2927" },
  SiMysql: { Icon: SiMysql, color: "#4479a1" },
  SiPostgresql: { Icon: SiPostgresql, color: "#4169e1" },
  SiMongodb: { Icon: SiMongodb, color: "#47a248" },
  SiGit: { Icon: SiGit, color: "#f05032" },
  SiDocker: { Icon: SiDocker, color: "#2496ed" },
  SiJira: { Icon: SiJira, color: "#0052cc" },
  SiGithub: { Icon: SiGithub, color: "#ffffff" },
}

export function TechStack() {
  return (
    <SectionWrapper id="tech">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <SectionHeading eyebrow="Stack" title="Tecnologías" />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TECH_STACK.map((category) => (
            <div
              key={category.category}
              className="rounded-2xl border border-white/[0.08] bg-card/60 p-5 backdrop-blur-sm transition-colors hover:border-indigo-400/40"
            >
              <h3 className="mb-4 text-sm font-medium uppercase tracking-wider text-muted-foreground">
                {category.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.items.map((tech) => {
                  const icon = icons[tech.icon]
                  return (
                    <span
                      key={tech.name}
                      className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-sm transition-all hover:-translate-y-0.5 hover:border-white/20 hover:bg-white/[0.07]"
                    >
                      {icon && <icon.Icon size={15} style={{ color: icon.color }} />}
                      {tech.name}
                    </span>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </motion.div>
    </SectionWrapper>
  )
}
