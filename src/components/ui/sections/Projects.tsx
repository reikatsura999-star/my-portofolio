import { projects } from "../../data/projects"
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github, Monitor } from "lucide-react"

export function Projects() {
  return (
    <section id="projects" className="py-24">
      <div className="mb-12 flex flex-col items-center text-center">
        <h2 className="text-3xl font-black tracking-tighter sm:text-4xl md:text-5xl">
          Featured <span className="text-primary italic">Projects</span>
        </h2>
        <div className="mt-4 h-1 w-20 rounded-full bg-primary/20"></div>
        <p className="mt-6 max-w-xl text-muted-foreground">
          A collection of my recent work, ranging from complex web applications
          to creative frontend experiments.
        </p>
      </div>

      <div className="grid gap-8 sm:grid-cols-2">
        {projects.map((project, index) => (
          <Card
            key={project.title}
            className="glass group relative overflow-hidden transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10"
            style={{ animationDelay: `${index * 0.1}s` }}
          >
            {/* Visual Header */}
            <div className="relative h-48 overflow-hidden bg-muted/50">
              <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/10 to-accent/10 transition-transform duration-500 group-hover:scale-110">
                <Monitor className="h-12 w-12 text-primary/30" />
              </div>
              <div className="absolute bottom-4 left-4 flex gap-2">
                {project.tech?.map((t) => (
                  <span key={t} className="rounded-full bg-background/80 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-primary backdrop-blur-md">
                    {t}
                  </span>
                ))}
              </div>
            </div>

            <CardHeader>
              <CardTitle className="text-xl font-bold tracking-tight group-hover:text-primary transition-colors">
                {project.title}
              </CardTitle>
            </CardHeader>

            <CardContent>
              <p className="line-clamp-3 text-sm leading-relaxed text-muted-foreground">
                {project.description}
              </p>
            </CardContent>

            <CardFooter className="flex gap-3">
              <Button size="sm" variant="outline" className="h-9 w-full rounded-full transition-all hover:bg-primary hover:text-primary-foreground">
                <Github className="mr-2 h-4 w-4" /> Code
              </Button>
              <Button size="sm" className="h-9 w-full rounded-full shadow-md transition-all">
                <ExternalLink className="mr-2 h-4 w-4" /> Demo
              </Button>
            </CardFooter>

            {/* Border Glow */}
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/20 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
          </Card>
        ))}
      </div>
    </section>
  )
}
