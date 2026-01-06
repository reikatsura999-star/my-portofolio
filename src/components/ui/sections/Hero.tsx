import { Button } from "@/components/ui/button"
import { ArrowRight, Github, Twitter } from "lucide-react"

export function Hero() {
  return (
    <section id="home" className="relative flex min-h-[80vh] flex-col justify-center py-24 pt-32">
      {/* Badge */}
      <div className="fade-in mb-6 inline-flex w-fit items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary backdrop-blur-sm">
        <span className="mr-2 flex h-2 w-2 rounded-full bg-primary animate-pulse"></span>
        Available for new projects
      </div>

      {/* Main Title */}
      <h1 className="fade-in text-5xl font-black tracking-tighter md:text-7xl lg:text-8xl">
        Building <span className="bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">Digital</span>
        <br />
        Experiences.
      </h1>

      <p className="fade-in mt-6 max-w-2xl text-lg text-muted-foreground md:text-xl" style={{ animationDelay: "0.2s" }}>
        Hi, I’m <span className="font-semibold text-foreground italic">Yanto</span> 👋.
        A Frontend Developer specializing in crafting high-performance,
        visually stunning web applications with React and Tailwind CSS.
      </p>

      {/* Buttons */}
      <div className="fade-in mt-10 flex flex-wrap gap-4" style={{ animationDelay: "0.4s" }}>
        <Button size="lg" className="h-12 rounded-full px-8 font-semibold shadow-lg transition-all hover:scale-105 active:scale-95">
          View Projects <ArrowRight className="ml-2 h-4 w-4" />
        </Button>
        <Button variant="outline" size="lg" className="h-12 rounded-full px-8 font-semibold backdrop-blur-sm transition-all hover:bg-background/80 hover:scale-105 active:scale-95">
          Get in Touch
        </Button>
      </div>

      {/* Social Links */}
      <div className="fade-in mt-12 flex items-center gap-6" style={{ animationDelay: "0.6s" }}>
        <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
          <Github className="h-5 w-5" />
        </a>
        <a href="#" className="text-muted-foreground transition-colors hover:text-primary">
          <Twitter className="h-5 w-5" />
        </a>
        <div className="h-[1px] w-12 bg-muted-foreground/20"></div>
        <p className="text-sm font-medium text-muted-foreground">Follow my journey</p>
      </div>

      {/* Decorative element */}
      <div className="absolute right-0 top-1/2 -z-10 h-64 w-64 -translate-y-1/2 rounded-full bg-primary/20 blur-[100px] animate-pulse-slow"></div>
    </section>
  )
}
