import { Navbar } from "@/components/ui/layout/Navbar"
import { Footer } from "@/components/ui/layout/Footer"
import { LoadingScreen } from "@/components/ui/layout/LoadingScreen"

import { Hero } from "@/components/ui/sections/Hero"
import { About } from "@/components/ui/sections/About"
import { Projects } from "@/components/ui/sections/Projects"
import { Skills } from "@/components/ui/sections/Skills"
import { Contact } from "@/components/ui/sections/Contact"

export default function App() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      {/* BACKGROUND DECORATION */}
      <div className="bg-grid fixed inset-0 z-0 opacity-20 pointer-events-none" />
      <div className="fixed top-[-10%] left-[-10%] h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="fixed bottom-[-10%] right-[-10%] h-[500px] w-[500px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      {/* LOADING SCREEN */}
      <LoadingScreen />

      {/* NAVBAR */}
      <Navbar />

      {/* MAIN CONTENT */}
      <main className="relative z-10 mx-auto max-w-5xl px-4">
        <Hero />
        <div className="section-divider my-12" />
        <About />
        <div className="section-divider my-12" />
        <Projects />
        <div className="section-divider my-12" />
        <Skills />
        <div className="section-divider my-12" />
        <Contact />
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  )
}
