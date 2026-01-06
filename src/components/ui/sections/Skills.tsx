export function Skills() {
  const skills = [
    { name: "React", category: "frontend" },
    { name: "TypeScript", category: "frontend" },
    { name: "Next.js", category: "frontend" },
    { name: "Tailwind CSS", category: "styling" },
    { name: "Three.js", category: "styling" },
    { name: "Node.js", category: "backend" },
    { name: "PostgreSQL", category: "backend" },
    { name: "Docker", category: "devops" },
    { name: "Git", category: "devops" },
    { name: "Vite", category: "tooling" },
    { name: "Figma", category: "design" },
  ]

  return (
    <section id="skills" className="py-24">
      <div className="mb-12">
        <h2 className="text-3xl font-black tracking-tighter md:text-5xl text-right">
          Technical <span className="text-primary italic">Toolkit</span>
        </h2>
        <div className="ml-auto mt-4 h-1 w-20 rounded-full bg-primary/20"></div>
      </div>

      <div className="flex flex-wrap justify-end gap-3">
        {skills.map((skill) => (
          <div
            key={skill.name}
            className="group relative cursor-default overflow-hidden rounded-xl border border-primary/10 bg-primary/5 px-6 py-3 transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:bg-primary/10"
          >
            <span className="relative z-10 text-sm font-bold tracking-tight text-muted-foreground transition-colors group-hover:text-primary">
              {skill.name}
            </span>
            <div className="absolute inset-0 z-0 bg-gradient-to-tr from-primary/5 to-transparent opacity-0 transition-opacity group-hover:opacity-100"></div>
          </div>
        ))}
      </div>
    </section>
  )
}
