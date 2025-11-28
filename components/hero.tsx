"use client"

import { Button } from "@/components/ui/button"
import { Play, Zap } from "lucide-react"
import { useEffect, useState } from "react"
import Image from "next/image"

export default function Hero() {
  const [scrollY, setScrollY] = useState(0)
  const [glitch, setGlitch] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY)
    }
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  useEffect(() => {
    const glitchInterval = setInterval(() => {
      setGlitch(true)
      setTimeout(() => setGlitch(false), 200)
    }, 4000)
    return () => clearInterval(glitchInterval)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0" style={{ transform: `translateY(${scrollY * 0.5}px)` }}>
        <Image
          src="/stranger-things-hero.jpg"
          alt="Stranger Things"
          fill
          className="object-cover opacity-40"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/60 to-background" />
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,transparent,transparent_2px,rgba(255,50,50,0.03)_2px,rgba(255,50,50,0.03)_4px)] opacity-30 animate-pulse" />

        <div className="absolute inset-0 opacity-20">
          <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-primary/30 to-transparent animate-drift" />
          <div
            className="absolute bottom-0 right-0 w-1/2 h-1/3 bg-gradient-to-tl from-accent/20 to-transparent animate-float"
            style={{ animationDelay: "2s" }}
          />
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 animate-pulse" />
        <div
          className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-primary to-transparent opacity-50 animate-pulse"
          style={{ animationDelay: "1s" }}
        />
        <div
          className="absolute top-0 left-0 w-1 h-full bg-gradient-to-b from-transparent via-primary to-transparent opacity-50 animate-pulse"
          style={{ animationDelay: "0.5s" }}
        />
        <div
          className="absolute top-0 right-0 w-1 h-full bg-gradient-to-b from-transparent via-primary to-transparent opacity-50 animate-pulse"
          style={{ animationDelay: "1.5s" }}
        />
      </div>

      <div className="absolute inset-0 opacity-20">
        <div
          className="absolute top-20 left-10 w-32 h-32 bg-primary/30 rounded-full blur-3xl animate-drift"
          style={{ transform: `translateY(${scrollY * 0.3}px)` }}
        />
        <div
          className="absolute bottom-40 right-20 w-48 h-48 bg-accent/20 rounded-full blur-3xl animate-drift"
          style={{
            transform: `translateY(${scrollY * 0.5}px)`,
            animationDelay: "3s",
          }}
        />
        <div className="absolute top-1/2 left-1/3 w-40 h-40 bg-primary/20 rounded-full blur-3xl animate-float" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-5xl mx-auto text-center space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 border border-primary/30 backdrop-blur-sm animate-glow-pulse">
            <Zap className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Now Streaming on Netflix</span>
          </div>

          <div className="animate-in fade-in zoom-in duration-1000 relative">
            <div className="absolute inset-0 bg-primary/20 blur-[100px] animate-pulse" />
            <div className={`transition-all duration-100 ${glitch ? "animate-glitch" : ""}`}>
              <Image
                src="/stranger-things-logo.png"
                alt="Stranger Things Logo"
                width={600}
                height={200}
                className="w-full max-w-2xl mx-auto h-auto hover:scale-105 transition-transform duration-500 relative z-10"
                style={{
                  filter:
                    "drop-shadow(0 0 15px rgba(255, 50, 50, 1)) drop-shadow(0 0 30px rgba(255, 50, 50, 0.7)) drop-shadow(0 0 45px rgba(255, 50, 50, 0.5)) drop-shadow(0 0 60px rgba(255, 50, 50, 0.3)) brightness(1.1) contrast(1.2)",
                  animation: "flicker 4s linear infinite, electric-pulse 2s ease-in-out infinite",
                }}
                priority
              />
              <div
                className="absolute -top-4 left-1/4 w-2 h-2 bg-primary rounded-full animate-spark"
                style={{ animationDelay: "0s" }}
              />
              <div
                className="absolute -top-2 right-1/3 w-1.5 h-1.5 bg-accent rounded-full animate-spark"
                style={{ animationDelay: "0.5s" }}
              />
              <div
                className="absolute -bottom-4 left-1/3 w-2 h-2 bg-primary rounded-full animate-spark"
                style={{ animationDelay: "1s" }}
              />
              <div
                className="absolute -bottom-2 right-1/4 w-1.5 h-1.5 bg-accent rounded-full animate-spark"
                style={{ animationDelay: "1.5s" }}
              />
              <div
                className="absolute top-1/2 -left-6 w-2 h-2 bg-primary rounded-full animate-spark"
                style={{ animationDelay: "0.7s" }}
              />
              <div
                className="absolute top-1/3 -right-6 w-1.5 h-1.5 bg-accent rounded-full animate-spark"
                style={{ animationDelay: "1.2s" }}
              />
            </div>
          </div>

          <p className="text-xl md:text-2xl lg:text-3xl text-foreground/80 max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
            {
              "When a young boy vanishes, a small town uncovers a mystery involving secret experiments, terrifying supernatural forces, and one strange little girl."
            }
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
            <Button
              size="lg"
              className="text-lg px-8 py-6 bg-primary hover:bg-primary/90 text-primary-foreground group relative overflow-hidden transform-gpu hover:scale-105 transition-all duration-300"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Play className="w-5 h-5" />
                Watch Now
              </span>
              <div className="absolute inset-0 bg-accent/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 border-primary/50 hover:bg-primary/10 hover:border-primary bg-transparent transform-gpu hover:scale-105 transition-all duration-300"
            >
              Explore The Upside Down
            </Button>
          </div>

          <div className="grid grid-cols-3 gap-8 max-w-2xl mx-auto pt-12 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700">
            <div className="space-y-2 group cursor-default">
              <div className="text-4xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">
                5
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Seasons</div>
            </div>
            <div className="space-y-2 group cursor-default">
              <div className="text-4xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">
                42
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Episodes</div>
            </div>
            <div className="space-y-2 group cursor-default">
              <div className="text-4xl font-bold text-primary group-hover:scale-110 transition-transform duration-300">
                100+
              </div>
              <div className="text-sm text-muted-foreground uppercase tracking-wider">Awards</div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-primary/50 rounded-full p-1">
          <div className="w-1.5 h-3 bg-primary rounded-full mx-auto animate-pulse" />
        </div>
      </div>
    </section>
  )
}
