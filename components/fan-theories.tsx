"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Lightbulb, Brain, Zap } from "lucide-react"

const theories = [
  {
    title: "Vecna's Final Plan",
    description:
      "Vecna's ultimate goal may be to merge the Upside Down with our world completely, creating a new reality where he rules as a god. His connection to Eleven and the Mind Flayer suggests he's been orchestrating events since Season 1.",
    icon: Brain,
  },
  {
    title: "Eleven's True Powers",
    description:
      "Eleven may possess the ability to not just close gates, but to rewrite reality itself. Her powers could be the key to erasing the Upside Down entirely, but at a tremendous personal cost that will be revealed in Season 5.",
    icon: Zap,
  },
  {
    title: "Will's Upside Down Connection",
    description:
      "Will Byers' time in the Upside Down may have given him permanent abilities he hasn't fully discovered yet. His connection could be the secret weapon needed to defeat Vecna, making him more important to the final battle than anyone realizes.",
    icon: Lightbulb,
  },
]

export default function FanTheories() {
  const sectionRef = useRef<HTMLElement>(null)
  const [visibleCards, setVisibleCards] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
            setVisibleCards((prev) => [...prev, index])
          }
        })
      },
      { threshold: 0.3 },
    )

    const cards = sectionRef.current?.querySelectorAll("[data-index]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-secondary/30 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-40 left-20 w-72 h-72 bg-accent/30 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-20 right-40 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4 animate-neon-glow">
            Fan Theories
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the mysteries and predictions about what's coming next
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {theories.map((theory, index) => {
            const Icon = theory.icon
            return (
              <Card
                key={index}
                data-index={index}
                className={`group bg-background/50 backdrop-blur-sm border-primary/20 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,50,50,0.3)] transition-all duration-500 ${
                  visibleCards.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 150}ms` }}
              >
                <CardHeader>
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                    <Icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                  </div>
                  <CardTitle className="text-2xl text-primary group-hover:text-accent transition-colors">
                    {theory.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-foreground/70 leading-relaxed">{theory.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
