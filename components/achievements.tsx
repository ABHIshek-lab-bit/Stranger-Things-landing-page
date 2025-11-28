"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Award, Star, TrendingUp, Trophy } from "lucide-react"

const achievements = [
  {
    title: "Emmy Awards",
    count: "39",
    subtitle: "Nominations",
    icon: Trophy,
    description: "Outstanding Drama Series",
  },
  {
    title: "Screen Actors Guild",
    count: "6",
    subtitle: "Wins",
    icon: Award,
    description: "Outstanding Ensemble",
  },
  {
    title: "IMDB Rating",
    count: "8.7",
    subtitle: "Out of 10",
    icon: Star,
    description: "1.2M+ User Ratings",
  },
  {
    title: "Rotten Tomatoes",
    count: "91%",
    subtitle: "Average Score",
    icon: Star,
    description: "Critics Consensus",
  },
  {
    title: "Global Records",
    count: "#1",
    subtitle: "Most Watched",
    icon: TrendingUp,
    description: "Netflix Series 2022",
  },
  {
    title: "MTV Movie Awards",
    count: "12",
    subtitle: "Wins",
    icon: Award,
    description: "Various Categories",
  },
]

export default function Achievements() {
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
      { threshold: 0.2 },
    )

    const cards = sectionRef.current?.querySelectorAll("[data-index]")
    cards?.forEach((card) => observer.observe(card))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="py-24 bg-background relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 right-1/4 w-80 h-80 bg-accent/30 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4 animate-neon-glow">
            Awards & Achievements
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Recognized globally for excellence in storytelling, acting, and production
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon
            return (
              <Card
                key={index}
                data-index={index}
                className={`group bg-gradient-to-br from-secondary/50 to-background border-primary/20 hover:border-primary/50 hover:shadow-[0_0_30px_rgba(255,50,50,0.3)] transition-all duration-500 ${
                  visibleCards.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
                }`}
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto group-hover:bg-primary/20 group-hover:scale-110 transition-all">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>

                  <div className="space-y-1">
                    <div className="text-5xl font-bold text-primary group-hover:scale-110 transition-transform inline-block">
                      {achievement.count}
                    </div>
                    <div className="text-sm text-muted-foreground uppercase tracking-wider">{achievement.subtitle}</div>
                  </div>

                  <h3 className="text-xl font-bold text-foreground">{achievement.title}</h3>

                  <p className="text-sm text-foreground/70">{achievement.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
