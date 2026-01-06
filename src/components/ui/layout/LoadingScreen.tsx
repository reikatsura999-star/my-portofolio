import { useEffect, useState } from "react"

export default function LoadingScreen() {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)

          // kasih jeda dikit biar fade-out halus
          setTimeout(() => setVisible(false), 300)
          return 100
        }
        return prev + 1
      })
    }, 20)

    return () => clearInterval(interval)
  }, [])

  if (!visible) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center bg-background transition-opacity duration-500 ${progress >= 100 ? "opacity-0" : "opacity-100"
        }`}
    >
      <div className="flex flex-col items-center gap-10">

        {/* CUBE SPINNER */}
        <div className="relative h-[70.4px] w-[70.4px] animate-cube-spinner [transform-style:preserve-3d]">
          <div className="absolute inset-0 border-[3.5px] border-[#f7c59f] bg-[#f7c59f]/10 [transform:translateZ(-35.2px)_rotateY(180deg)]"></div>
          <div className="absolute inset-0 origin-top-right border-[3.5px] border-[#f7c59f] bg-[#f7c59f]/10 [transform:rotateY(-270deg)_translateX(50%)]"></div>
          <div className="absolute inset-0 origin-left border-[3.5px] border-[#f7c59f] bg-[#f7c59f]/10 [transform:rotateY(270deg)_translateX(-50%)]"></div>
          <div className="absolute inset-0 origin-top border-[3.5px] border-[#f7c59f] bg-[#f7c59f]/10 [transform:rotateX(90deg)_translateY(-50%)]"></div>
          <div className="absolute inset-0 origin-bottom border-[3.5px] border-[#f7c59f] bg-[#f7c59f]/10 [transform:rotateX(-90deg)_translateY(50%)]"></div>
          <div className="absolute inset-0 border-[3.5px] border-[#f7c59f] bg-[#f7c59f]/10 [transform:translateZ(35.2px)]"></div>
        </div>

        <div className="flex flex-col items-center gap-4">
          {/* BRAND / LOGO */}
          <div className="text-2xl font-semibold tracking-wide animate-scale-in">
            Nyong<span className="text-primary">.</span>
          </div>

          {/* PROGRESS BAR */}
          <div className="h-1 w-60 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-primary transition-all duration-200 ease-linear"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* TEXT */}
          <span className="text-xs tracking-widest text-muted-foreground uppercase">
            Loading Experience
          </span>
        </div>
      </div>
    </div>
  )
}
export { LoadingScreen }