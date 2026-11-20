"use client"

import { motion } from "framer-motion"
import { cn } from "@/lib/utils"
import type { ProjectCategory } from "@/types/project"

interface FilterBarProps {
  categories: ProjectCategory[]
  activeCategory: string
  onCategoryChange: (category: string) => void
}

export function FilterBar({ categories, activeCategory, onCategoryChange }: FilterBarProps) {
  const options = [{ value: "all", label: "Todos" }, ...categories.map((c) => ({ value: c, label: c }))]

  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => {
        const active = activeCategory === opt.value
        return (
          <button
            key={opt.value}
            onClick={() => onCategoryChange(opt.value)}
            className={cn(
              "relative rounded-full border px-4 py-1.5 text-sm transition-colors",
              active
                ? "border-transparent text-white"
                : "border-border bg-card/40 text-muted-foreground hover:border-indigo-400/40 hover:text-foreground"
            )}
          >
            {active && (
              <motion.span
                layoutId="activeFilter"
                className="absolute inset-0 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 shadow-lg shadow-indigo-500/25"
                transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
              />
            )}
            <span className="relative">{opt.label}</span>
          </button>
        )
      })}
    </div>
  )
}
