"use client"

import { useEffect, useRef, useState } from "react"

export default function About() {
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent opacity-50" />

      <div className="container mx-auto px-4 relative z-10">
        <div
          className={`max-w-4xl mx-auto text-center space-y-8 transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary animate-neon-glow">About The Show</h2>

          <div className="space-y-6">
            <div className="inline-flex items-center gap-3 px-6 py-3 rounded-full bg-primary/10 border border-primary/30 backdrop-blur-sm">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary">Genre:</span>
              <span className="text-sm font-medium text-foreground">Sci-Fi • Mystery • Thriller • Horror</span>
            </div>

            <p className="text-lg md:text-xl text-foreground/80 leading-relaxed">
              Set in the 1980s in the fictional town of Hawkins, Indiana, Stranger Things follows a group of young
              friends who witness supernatural forces and secret government experiments. When Will Byers mysteriously
              vanishes, his mother Joyce, Police Chief Jim Hopper, and Will's friends embark on an extraordinary journey
              to find him. Along the way, they encounter a strange girl with psychokinetic abilities named Eleven,
              uncover a secret laboratory conducting sinister experiments, and discover a terrifying alternate dimension
              called the Upside Down.
            </p>

            <p className="text-base md:text-lg text-foreground/70 leading-relaxed">
              As the series progresses through multiple seasons, the stakes grow higher as our heroes face increasingly
              dangerous threats from the Upside Down, including the Mind Flayer and the terrifying Vecna. The show
              masterfully blends sci-fi horror with heartfelt coming-of-age storytelling, nostalgic 80s references, and
              unforgettable characters that have captured audiences worldwide.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">2016</div>
                <div className="text-sm text-muted-foreground uppercase">First Aired</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">5</div>
                <div className="text-sm text-muted-foreground uppercase">Seasons</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">195</div>
                <div className="text-sm text-muted-foreground uppercase">Countries</div>
              </div>
              <div className="space-y-2">
                <div className="text-3xl font-bold text-primary">9.1/10</div>
                <div className="text-sm text-muted-foreground uppercase">IMDB Rating</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
