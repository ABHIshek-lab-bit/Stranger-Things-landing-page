"use client"

import { useEffect, useRef, useState } from "react"

export default function Trailer() {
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
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />

      <div className="container mx-auto px-4 relative z-10">
        <div
          className={`max-w-5xl mx-auto transition-all duration-1000 ${isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"}`}
        >
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4 animate-neon-glow">
              Watch The Trailer
            </h2>
            <p className="text-lg text-muted-foreground">Experience the thrilling world of Stranger Things</p>
          </div>

          <div className="relative aspect-video rounded-lg overflow-hidden border-2 border-primary/30 shadow-[0_0_50px_rgba(255,50,50,0.3)] hover:shadow-[0_0_80px_rgba(255,50,50,0.5)] transition-all duration-300">
            <iframe
              className="w-full h-full"
              src="https://www.youtube.com/embed/b9EkMc79ZSU?quality=hd1080&hd=1"
              title="Stranger Things Official Trailer"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      </div>
    </section>
  )
}
