"use client"

import type React from "react"

import { useEffect, useState, useRef } from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"

const monsters = [
  {
    name: "The Demogorgon",
    description: "A predatory humanoid creature from the Upside Down with a terrifying flower-like head",
    image: "/monster-demogorgon.jpg",
    season: "Season 1",
  },
  {
    name: "Mind Flayer",
    description: "The monstrous overlord of the Upside Down, a massive spider-like entity",
    image: "/monster-mindflayer.jpg",
    season: "Season 2-3",
  },
  {
    name: "Vecna",
    description: "The most powerful villain yet - a dark wizard with devastating psychic abilities",
    image: "/monster-vecna.jpg",
    season: "Season 4",
  },
  {
    name: "Demodogs",
    description: "Juvenile Demogorgons that hunt in packs with incredible speed and ferocity",
    image: "/monster-demodogs.jpg",
    season: "Season 2",
  },
  {
    name: "The Flayed",
    description: "Possessed humans controlled by the Mind Flayer, forming a terrifying hive mind",
    image: "/monster-flayed.jpg",
    season: "Season 3",
  },
  {
    name: "Demobats",
    description: "Flying bat-like creatures from the Upside Down with razor-sharp teeth",
    image: "/monster-demobats.jpg",
    season: "Season 4",
  },
]

export default function Monsters() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const sectionRef = useRef<HTMLElement>(null)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current)
      }
    }
  }, [])

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect()
    setMousePosition({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    })
  }

  return (
    <section
      ref={sectionRef}
      className="relative py-24 overflow-hidden bg-gradient-to-b from-background via-secondary/20 to-background"
    >
      {/* Animated background */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 bg-primary/30 rounded-full blur-3xl animate-drift" />
        <div
          className="absolute bottom-20 right-10 w-96 h-96 bg-destructive/20 rounded-full blur-3xl animate-drift"
          style={{ animationDelay: "2s" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="text-center space-y-4 mb-16">
          <h2
            className={`text-4xl md:text-5xl lg:text-6xl font-bold text-primary transition-all duration-1000 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
            style={{
              textShadow:
                "0 0 10px rgba(255, 50, 50, 0.8), 0 0 20px rgba(255, 50, 50, 0.5), 0 0 30px rgba(255, 50, 50, 0.3)",
            }}
          >
            Creatures of the Upside Down
          </h2>
          <p
            className={`text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto transition-all duration-1000 delay-200 ${
              isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
            }`}
          >
            Face the terrifying monsters that lurk in the shadows of Hawkins
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" onMouseMove={handleMouseMove}>
          {monsters.map((monster, index) => (
            <Card
              key={index}
              className={`group relative overflow-hidden bg-card/50 backdrop-blur-sm border-primary/20 hover:border-primary/60 transition-all duration-500 cursor-pointer ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
              }`}
              style={{
                transitionDelay: `${index * 150}ms`,
                transform:
                  hoveredIndex === index
                    ? `perspective(1000px) rotateX(${(mousePosition.y - 150) * 0.05}deg) rotateY(${(mousePosition.x - 150) * 0.05}deg) scale(1.05)`
                    : "",
              }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <CardContent className="p-0">
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={monster.image || "/placeholder.svg"}
                    alt={monster.name}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-80 group-hover:opacity-90 transition-opacity" />

                  {/* Glowing effect on hover */}
                  <div
                    className={`absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300`}
                    style={{
                      boxShadow: "inset 0 0 50px rgba(255, 50, 50, 0.5)",
                    }}
                  />
                </div>

                <div className="p-6 space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-primary group-hover:text-accent transition-colors">
                      {monster.name}
                    </h3>
                    <span className="text-xs px-3 py-1 rounded-full bg-primary/20 text-primary border border-primary/30">
                      {monster.season}
                    </span>
                  </div>
                  <p className="text-muted-foreground leading-relaxed">{monster.description}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Floating monster silhouettes */}
        <div className="absolute top-20 left-10 w-32 h-32 opacity-5 animate-float pointer-events-none">
          <Image src="/monster-demogorgon.jpg" alt="" fill className="object-contain" />
        </div>
        <div
          className="absolute bottom-40 right-20 w-40 h-40 opacity-5 animate-drift pointer-events-none"
          style={{ animationDelay: "3s" }}
        >
          <Image src="/monster-vecna.jpg" alt="" fill className="object-contain" />
        </div>
      </div>
    </section>
  )
}
