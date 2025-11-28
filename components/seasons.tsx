"use client"

import { useEffect, useRef, useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, Clock } from "lucide-react"
import Image from "next/image"

const seasons = [
  {
    number: 1,
    title: "The Vanishing of Will Byers",
    year: "2016",
    episodes: 8,
    description:
      "A young boy mysteriously disappears, and his friends set out to find him, uncovering supernatural forces and government secrets.",
    image: "/stranger-things-season-1-poster-will-byers-missing.jpg",
  },
  {
    number: 2,
    title: "The Mind Flayer Rises",
    year: "2017",
    episodes: 9,
    description:
      "Will's connection to a sinister entity from the Upside Down threatens the town of Hawkins and everyone in it.",
    image: "/stranger-things-season-2-poster-mind-flayer-shadow.jpg",
  },
  {
    number: 3,
    title: "Starcourt Mall",
    year: "2019",
    episodes: 8,
    description:
      "Summer brings new dangers as the Mind Flayer returns, and a secret Russian operation threatens to open the gate once more.",
    image: "/stranger-things-season-3-poster-starcourt-mall-80s.jpg",
  },
  {
    number: 4,
    title: "Vecna Attacks",
    year: "2022",
    episodes: 9,
    description:
      "A terrifying new villain emerges from the Upside Down, targeting Hawkins with a vengeance and a dark connection to Eleven's past.",
    image: "/stranger-things-season-4-poster-vecna-horror-dark.jpg",
  },
  {
    number: 5,
    title: "The Final Battle",
    year: "2025",
    episodes: 8,
    description:
      "Vol 1: 4 episodes released Nov 27. Vol 2: 3 episodes on Dec 25. Vol 3: Final episode on New Year's Eve, Dec 31.",
    image: "/stranger-things-season-5-poster-final-season-upsid.jpg",
    comingSoon: false,
    volumes: [
      { vol: 1, released: "Nov 27, 2025", episodes: 4 },
      { vol: 2, releasing: "Dec 25, 2025", episodes: 3 },
      { vol: 3, releasing: "Dec 31, 2025", episodes: 1, special: "New Year's Eve" },
    ],
  },
]

export default function Seasons() {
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
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 right-20 w-64 h-64 bg-primary/20 rounded-full blur-3xl animate-pulse" />
        <div
          className="absolute bottom-40 left-20 w-80 h-80 bg-accent/20 rounded-full blur-3xl animate-pulse"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-4 animate-neon-glow">Seasons</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Journey through every season of Stranger Things and relive the thrilling adventures
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-8">
          {seasons.map((season, index) => (
            <Card
              key={season.number}
              data-index={index}
              className={`group relative overflow-hidden bg-secondary/50 border-primary/20 hover:border-primary/50 transition-all duration-500 ${
                visibleCards.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
              } ${season.comingSoon ? "border-accent/50" : ""}`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="relative h-[400px] overflow-hidden">
                <Image
                  src={season.image || "/placeholder.svg"}
                  alt={`Season ${season.number}`}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent opacity-90" />

                {season.number === 5 && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-accent rounded-full text-xs font-bold uppercase animate-pulse">
                    Vol 1 Out Now
                  </div>
                )}

                {season.comingSoon && (
                  <div className="absolute top-4 right-4 px-3 py-1 bg-accent rounded-full text-xs font-bold uppercase">
                    Coming Soon
                  </div>
                )}

                <div className="absolute top-4 left-4 w-12 h-12 bg-primary/90 rounded-full flex items-center justify-center text-2xl font-bold">
                  {season.number}
                </div>
              </div>

              <CardContent className="p-6 space-y-3">
                <h3 className="text-xl font-bold text-primary group-hover:text-accent transition-colors">
                  {season.title}
                </h3>

                <div className="flex items-center gap-4 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" />
                    {season.year}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {season.episodes} {typeof season.episodes === "number" ? "Episodes" : ""}
                  </div>
                </div>

                <p className="text-sm text-foreground/70 leading-relaxed line-clamp-3">{season.description}</p>

                {season.number === 5 && (
                  <div className="mt-4">
                    {season.volumes.map((volume) => (
                      <div key={volume.vol} className="flex items-center gap-2 text-sm text-muted-foreground">
                        <div className="bg-accent rounded-full px-2 py-1 text-xs font-bold uppercase">
                          Vol {volume.vol}
                        </div>
                        {volume.released ? (
                          <span>Released on {volume.released}</span>
                        ) : (
                          <span>Releasing on {volume.releasing}</span>
                        )}
                        <span>
                          {volume.episodes} {volume.special ? `(${volume.special})` : ""} Episode
                          {volume.episodes > 1 ? "s" : ""}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
