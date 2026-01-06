export function Footer() {
  return (
    <footer className="border-t">
      <div className="mx-auto max-w-5xl px-4 py-10 flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © {new Date().getFullYear()} nyong. All rights reserved.
        </p>

        <div className="flex gap-4 text-sm">
          <a
            href="https://github.com/reikatsura999-star?tab=repositories"
            className="text-muted-foreground hover:text-foreground transition"
          >
            GitHub
          </a>
          <a
            href="https://linkedin.com/in/username"
            className="text-muted-foreground hover:text-foreground transition"
          >
            LinkedIn
          </a>
          <a
            href="mailto:email@example.com"
            className="text-muted-foreground hover:text-foreground transition"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  )
}
