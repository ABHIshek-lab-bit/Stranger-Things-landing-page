"use client"

import { Button } from "@/components/ui/button"
import { Play } from "lucide-react"
import { useEffect, useState } from "react"

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      // Show button after scrolling down 300px
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <a
      href="https://www.netflix.com/title/80057281"
      target="_blank"
      rel="noopener noreferrer"
      className={`fixed right-8 bottom-8 z-50 transition-all duration-500 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
      }`}
    >
      <Button
        size="lg"
        className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-full shadow-[0_0_30px_rgba(255,50,50,0.6)] hover:shadow-[0_0_50px_rgba(255,50,50,0.8)] animate-glow-pulse group"
      >
        <div className="flex items-center gap-3">
          <Play className="w-6 h-6 group-hover:scale-110 transition-transform fill-current" />
          <span className="text-lg font-bold whitespace-nowrap">Watch on Netflix</span>
        </div>
      </Button>
    </a>
  )
}
