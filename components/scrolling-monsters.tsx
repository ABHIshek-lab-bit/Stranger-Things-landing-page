"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function ScrollingMonsters() {
  const [scrollProgress, setScrollProgress] = useState(0)
  const [isNearEnd, setIsNearEnd] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      const windowHeight = window.innerHeight
      const documentHeight = document.documentElement.scrollHeight - windowHeight
      const scrolled = window.scrollY
      const progress = (scrolled / documentHeight) * 100

      setIsNearEnd(progress > 85)
      setScrollProgress(progress)
    }

    handleScroll()
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  if (isNearEnd) return null

  const opacity = Math.max(0, 1 - scrollProgress / 80)
  const baseProgress = scrollProgress * 0.05

  const monsters = [
    { src: "/monster-demogorgon.jpg", alt: "Demogorgon" },
    { src: "/monster-mindflayer.jpg", alt: "Mind Flayer" },
    { src: "/monster-vecna.jpg", alt: "Vecna" },
    { src: "/monster-demodogs.jpg", alt: "Demodogs" },
  ]

  return (
    <>
      {/* Top Left Monster */}
      <div
        className="fixed z-10 pointer-events-none"
        style={{
          top: `${10 + Math.sin(baseProgress) * 30}px`,
          left: `${-30 + scrollProgress * 2}px`,
          opacity,
          transform: `rotate(${scrollProgress / 2}deg)`,
        }}
      >
        <Image
          src={monsters[0].src || "/placeholder.svg"}
          alt={monsters[0].alt}
          width={120}
          height={120}
          className="object-contain drop-shadow-[0_0_30px_rgba(255,0,0,0.7)] animate-pulse"
        />
      </div>

      {/* Top Right Monster */}
      <div
        className="fixed z-10 pointer-events-none"
        style={{
          top: `${10 - Math.sin(baseProgress) * 30}px`,
          right: `${-30 + scrollProgress * 2}px`,
          opacity,
          transform: `scaleX(-1) rotate(${-scrollProgress / 2}deg)`,
        }}
      >
        <Image
          src={monsters[1].src || "/placeholder.svg"}
          alt={monsters[1].alt}
          width={140}
          height={140}
          className="object-contain drop-shadow-[0_0_30px_rgba(255,0,0,0.7)] animate-pulse"
        />
      </div>

      {/* Bottom Left Monster */}
      <div
        className="fixed z-10 pointer-events-none"
        style={{
          bottom: `${10 - Math.sin(baseProgress * 1.2) * 30}px`,
          left: `${-30 + scrollProgress * 1.8}px`,
          opacity,
          transform: `rotate(${-scrollProgress / 3}deg)`,
        }}
      >
        <Image
          src={monsters[2].src || "/placeholder.svg"}
          alt={monsters[2].alt}
          width={130}
          height={130}
          className="object-contain drop-shadow-[0_0_30px_rgba(255,0,0,0.7)] animate-pulse"
        />
      </div>

      {/* Bottom Right Monster */}
      <div
        className="fixed z-10 pointer-events-none"
        style={{
          bottom: `${10 + Math.sin(baseProgress * 1.2) * 30}px`,
          right: `${-30 + scrollProgress * 1.8}px`,
          opacity,
          transform: `scaleX(-1) rotate(${scrollProgress / 3}deg)`,
        }}
      >
        <Image
          src={monsters[3].src || "/placeholder.svg"}
          alt={monsters[3].alt}
          width={150}
          height={150}
          className="object-contain drop-shadow-[0_0_30px_rgba(255,0,0,0.7)] animate-pulse"
        />
      </div>
    </>
  )
}
