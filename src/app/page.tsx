import { Hero } from "@/components/sections/Hero"
import { About } from "@/components/sections/About"
import { TechStack } from "@/components/sections/TechStack"
import { Projects } from "@/components/sections/Projects"
import { Experience } from "@/components/sections/Experience"
import { EducationSection } from "@/components/sections/Education"
import { SkillsSection } from "@/components/sections/Skills"
import { CertificatesSection } from "@/components/sections/Certificates"
import { Contact } from "@/components/sections/Contact"
import { getProjects } from "@/services/projectService"
import { fetchUser } from "@/services/github"

export default async function Home() {
  const [projects, user] = await Promise.all([getProjects(), fetchUser()])

  const languageCount = new Set(
    projects.flatMap((p) => {
      const langs = Object.keys(p.languages)
      return langs.length > 0 ? langs : p.topics
    })
  ).size

  return (
    <>
      <Hero />
      <About user={user} repoCount={projects.length} languageCount={languageCount} />
      <TechStack />
      <Projects projects={projects} />
      <Experience />
      <EducationSection />
      <SkillsSection />
      <CertificatesSection />
      <Contact />
    </>
  )
}
