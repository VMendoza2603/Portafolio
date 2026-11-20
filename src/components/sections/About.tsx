"use client"

import Image from "next/image"
import { motion } from "framer-motion"
import { MapPin } from "lucide-react"
import { SectionWrapper } from "@/components/shared/SectionWrapper"
import { SectionHeading } from "@/components/shared/SectionHeading"
import { SITE } from "@/lib/constants"
import type { GitHubUser } from "@/types/github"

interface AboutProps {
  user: GitHubUser | null
  repoCount: number
  languageCount: number
}

export function About({ user, repoCount, languageCount }: AboutProps) {
  const yearsCoding = user
    ? Math.max(1, new Date().getFullYear() - new Date(user.created_at).getFullYear())
    : null

  const stats = [
    { value: user?.public_repos ?? repoCount, label: "Repositorios" },
    { value: languageCount, label: "Lenguajes" },
    ...(yearsCoding ? [{ value: `${yearsCoding}+`, label: "Años en GitHub" }] : []),
  ]

  return (
    <SectionWrapper id="about">
      <SectionHeading eyebrow="Conóceme" title="Sobre mí" />

      <div className="grid items-start gap-12 md:grid-cols-[280px_1fr] lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto w-full max-w-[280px]"
        >
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-indigo-500/40 via-violet-500/20 to-transparent blur-2xl" />
            <div className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-card">
              {user?.avatar_url ? (
                <Image
                  src={user.avatar_url}
                  alt={`Foto de ${SITE.name}`}
                  fill
                  sizes="280px"
                  className="object-cover"
                  priority
                />
              ) : (
                <div className="flex h-full items-center justify-center text-6xl font-bold text-white/20">
                  VM
                </div>
              )}
            </div>
            <a
              href={SITE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="absolute -bottom-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/10 bg-background/90 px-4 py-1.5 font-mono text-xs text-indigo-200 shadow-lg backdrop-blur-md transition-colors hover:text-white"
            >
              @{user?.login ?? "VMendoza2603"}
            </a>
          </div>
          <p className="mt-8 flex items-center justify-center gap-1.5 text-sm text-muted-foreground">
            <MapPin size={14} />
            {user?.location ?? SITE.location}
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <div className="space-y-4 leading-relaxed text-muted-foreground">
            <p>
              Soy un desarrollador <span className="text-foreground">Full Stack</span> con experiencia en
              tecnologías modernas como React, Next.js, TypeScript y Node.js. Mi enfoque está en construir
              aplicaciones web escalables, optimizadas y con código limpio.
            </p>
            <p>
              Actualmente curso <span className="text-foreground">Ingeniería en Software</span> en la
              Universidad Estatal de Milagro, donde combino la formación académica con proyectos prácticos
              que abarcan desde el desarrollo frontend hasta la implementación de APIs y sistemas backend.
            </p>
            <p>
              Me apasiona la arquitectura de software y las buenas prácticas de desarrollo. Cada proyecto
              es una oportunidad para aprender, mejorar y crear soluciones que realmente marquen la
              diferencia.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-3 gap-3 sm:gap-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/[0.08] bg-card/60 p-4 text-center backdrop-blur-sm transition-colors hover:border-indigo-400/40 sm:p-5"
              >
                <p className="bg-gradient-to-br from-white to-indigo-300 bg-clip-text text-2xl font-bold text-transparent sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs text-muted-foreground sm:text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </SectionWrapper>
  )
}
