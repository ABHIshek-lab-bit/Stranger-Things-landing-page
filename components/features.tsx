"use client"

import { Film, Users, Zap, Sparkles, Ghost, Radio } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { useEffect, useRef, useState } from "react"

const features = [
  {
    icon: Film,
    title: "Epic Storytelling",
    description:
      "Experience gripping narratives that blend sci-fi horror with coming-of-age drama across five incredible seasons.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Users,
    title: "Unforgettable Characters",
    description:
      "Follow the journey of Eleven, Mike, Dustin, Lucas, Will, and the entire gang as they face unimaginable dangers.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Ghost,
    title: "The Upside Down",
    description: "Explore a dark parallel dimension filled with terrifying creatures and supernatural mysteries.",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    icon: Zap,
    title: "Mind-Blowing Powers",
    description: "Witness Eleven's incredible telekinetic and psychic abilities as she battles the forces of evil.",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
  {
    icon: Radio,
    title: "80s Nostalgia",
    description: "Immerse yourself in authentic 80s culture, from the synth-wave soundtrack to the retro aesthetics.",
    color: "text-chart-5",
    bgColor: "bg-chart-5/10",
  },
  {
    icon: Sparkles,
    title: "Award-Winning",
    description:
      "Join millions of fans worldwide in celebrating one of the most critically acclaimed series of all time.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
]

export default function Features() {
  const [visibleCards, setVisibleCards] = useState<boolean[]>(new Array(features.length).fill(false))
  const cardRefs = useRef<(HTMLDivElement | null)[]>([])

  useEffect(() => {
    const observers = cardRefs.current.map((card, index) => {
      if (!card) return null

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleCards((prev) => {
                const newVisible = [...prev]
                newVisible[index] = true
                return newVisible
              })
            }
          })
        },
        { threshold: 0.2 },
      )

      observer.observe(card)
      return observer
    })

    return () => {
      observers.forEach((observer) => observer?.disconnect())
    }
  }, [])

  return (
    <section className="relative py-24 lg:py-32">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">Why Stranger Things?</h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            Discover what makes this supernatural thriller a global phenomenon
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {features.map((feature, index) => (
            <div
              key={index}
              ref={(el) => {
                cardRefs.current[index] = el
              }}
              className={`transition-all duration-700 ${
                visibleCards[index] ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-300 group hover:scale-105">
                <CardContent className="p-6 space-y-4">
                  <div
                    className={`w-12 h-12 rounded-lg ${feature.bgColor} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}
                  >
                    <feature.icon className={`w-6 h-6 ${feature.color}`} />
                  </div>
                  <h3 className="text-xl font-semibold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
