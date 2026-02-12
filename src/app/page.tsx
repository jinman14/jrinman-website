import Hero from "@/src/components/Hero"
import Skills from "@/src/components/Skills"
import Projects from "@/src/components/Projects"
import Contact from "@/src/components/Contact"

export default function Home() {
  return (
    <main className="scroll-smooth">
      <Hero />
      <Projects />
      <Skills />
      <Contact />
    </main>
  )
}