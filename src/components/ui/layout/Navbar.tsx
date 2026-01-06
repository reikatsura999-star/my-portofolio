import { useState, useEffect } from "react"
import { Monitor, Smartphone, Menu, X } from "lucide-react"

const sections = ["home", "about", "projects", "skills", "contact"]

export function Navbar() {
  const [active, setActive] = useState("home")
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20)
      const scrollPosition = window.scrollY + 100

      sections.forEach((section) => {
        const el = document.getElementById(section)
        if (el) {
          const top = el.offsetTop
          const bottom = top + el.offsetHeight
          if (scrollPosition >= top && scrollPosition < bottom) {
            setActive(section)
          }
        }
      })
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-300 ${scrolled ? "py-4" : "py-6"
      }`}>
      <nav className={`mx-auto flex max-w-5xl items-center justify-between px-4 py-2 transition-all duration-500 ${scrolled ? "glass rounded-full shadow-lg" : ""
        }`}>
        <a href="#home" className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-black">
            Y
          </div>
          <span className="text-xl font-black tracking-tighter">
            YANTO<span className="text-primary italic">.DEV</span>
          </span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-2">
          {sections.map((section) => (
            <a
              key={section}
              href={`#${section}`}
              className={`relative px-4 py-2 text-sm font-medium transition-all duration-300 hover:text-primary ${active === section
                  ? "text-primary"
                  : "text-muted-foreground"
                }`}
            >
              {section.charAt(0).toUpperCase() + section.slice(1)}
              {active === section && (
                <span className="absolute bottom-1 left-4 right-4 h-0.5 rounded-full bg-primary transition-all duration-300"></span>
              )}
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="absolute top-full left-4 right-4 mt-2 overflow-hidden rounded-2xl glass border border-primary/10 p-4 md:hidden animate-in fade-in slide-in-from-top-4">
          <div className="flex flex-col gap-2">
            {sections.map((section) => (
              <a
                key={section}
                href={`#${section}`}
                onClick={() => setMobileMenuOpen(false)}
                className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-medium transition-all ${active === section
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-primary/5 hover:text-foreground"
                  }`}
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}
