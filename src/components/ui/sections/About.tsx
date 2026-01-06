import { Code2, Palette, Zap } from "lucide-react"

export function About() {
  const focusAreas = [
    {
      icon: <Code2 className="h-6 w-6 text-primary" />,
      title: "Clean Code",
      description: "Writing maintainable, scalable, and well-documented code."
    },
    {
      icon: <Palette className="h-6 w-6 text-primary" />,
      title: "Modern UI",
      description: "Crafting visually stunning and intuitive user interfaces."
    },
    {
      icon: <Zap className="h-6 w-6 text-primary" />,
      title: "Performance",
      description: "Optimizing for speed and smooth user experiences."
    }
  ]

  return (
    <section id="about" className="py-24">
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="text-3xl font-black tracking-tighter md:text-5xl">
            Who am <span className="text-primary italic">I?</span>
          </h2>
          <div className="mt-4 h-1 w-16 rounded-full bg-primary/20"></div>

          <div className="mt-8 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>
              I’m a passion-driven <span className="font-semibold text-foreground">Frontend Developer</span> based in Indonesia.
              My journey started with a curiosity for how things work on the web,
              which evolved into a professional career building high-impact digital products.
            </p>
            <p>
              I believe that great software is built at the intersection of
              <span className="font-semibold text-foreground"> design, technology, and empathy</span>.
              I don't just write code; I create experiences that solve real-world problems.
            </p>
          </div>
        </div>

        <div className="grid gap-4">
          {focusAreas.map((area, index) => (
            <div
              key={index}
              className="glass group flex items-start gap-4 rounded-2xl p-6 transition-all duration-300 hover:bg-primary/5 hover:scale-[1.02]"
            >
              <div className="rounded-xl bg-primary/10 p-3 transition-colors group-hover:bg-primary/20">
                {area.icon}
              </div>
              <div>
                <h3 className="text-lg font-bold tracking-tight">{area.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{area.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
