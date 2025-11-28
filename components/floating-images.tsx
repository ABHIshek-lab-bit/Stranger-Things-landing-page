"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function FloatingImages() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth - 0.5) * 20,
        y: (e.clientY / window.innerHeight - 0.5) * 20,
      })
    }

    window.addEventListener("mousemove", handleMouseMove)
    return () => window.removeEventListener("mousemove", handleMouseMove)
  }, [])

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
      {/* Floating Eleven - Top left */}
      <div
        className="absolute top-20 left-10 opacity-10 animate-float"
        style={{
          transform: `translate(${mousePosition.x * 0.5}px, ${mousePosition.y * 0.5}px)`,
          transition: "transform 0.3s ease-out",
        }}
      >
        <Image
          src="/eleven-from-stranger-things-character-portrait-wit.jpg"
          alt="Eleven"
          width={200}
          height={200}
          className="rounded-lg"
        />
      </div>

      {/* Floating Demogorgon - Top right */}
      <div
        className="absolute top-40 right-20 opacity-10 animate-drift"
        style={{
          transform: `translate(${mousePosition.x * -0.3}px, ${mousePosition.y * -0.3}px)`,
          transition: "transform 0.3s ease-out",
          animationDelay: "2s",
        }}
      >
        <Image
          src="/demogorgon-monster-from-stranger-things-dark-silho.jpg"
          alt="Demogorgon"
          width={180}
          height={180}
          className="rounded-lg"
        />
      </div>

      {/* Floating Kids on Bikes - Bottom left */}
      <div
        className="absolute bottom-40 left-20 opacity-10 animate-float"
        style={{
          transform: `translate(${mousePosition.x * 0.4}px, ${mousePosition.y * 0.4}px)`,
          transition: "transform 0.3s ease-out",
          animationDelay: "4s",
        }}
      >
        <Image
          src="/mike-and-will-from-stranger-things-kids-on-bikes.jpg"
          alt="The Gang"
          width={220}
          height={220}
          className="rounded-lg"
        />
      </div>

      {/* Floating Hawkins Lab - Bottom right */}
      <div
        className="absolute bottom-20 right-10 opacity-10 animate-drift"
        style={{
          transform: `translate(${mousePosition.x * -0.6}px, ${mousePosition.y * -0.6}px)`,
          transition: "transform 0.3s ease-out",
          animationDelay: "1s",
        }}
      >
        <Image
          src="/hawkins-laboratory-from-stranger-things-building-e.jpg"
          alt="Hawkins Lab"
          width={190}
          height={190}
          className="rounded-lg"
        />
      </div>

      {/* Floating Dustin - Center left */}
      <div
        className="absolute top-1/2 left-5 opacity-10 animate-float"
        style={{
          transform: `translate(${mousePosition.x * 0.7}px, ${mousePosition.y * 0.7}px)`,
          transition: "transform 0.3s ease-out",
          animationDelay: "3s",
        }}
      >
        <Image
          src="/dustin-henderson-from-stranger-things-with-his-ico.jpg"
          alt="Dustin"
          width={160}
          height={160}
          className="rounded-lg"
        />
      </div>

      {/* Floating Upside Down - Center right */}
      <div
        className="absolute top-1/3 right-5 opacity-10 animate-drift"
        style={{
          transform: `translate(${mousePosition.x * -0.5}px, ${mousePosition.y * -0.5}px)`,
          transition: "transform 0.3s ease-out",
          animationDelay: "5s",
        }}
      >
        <Image
          src="/upside-down-world-from-stranger-things-dark-vines-.jpg"
          alt="Upside Down"
          width={210}
          height={210}
          className="rounded-lg"
        />
      </div>

      {/* Floating Steve - Mid top */}
      <div
        className="absolute top-10 left-1/3 opacity-10 animate-float"
        style={{
          transform: `translate(${mousePosition.x * 0.3}px, ${mousePosition.y * 0.3}px)`,
          transition: "transform 0.3s ease-out",
          animationDelay: "6s",
        }}
      >
        <Image
          src="/steve-harrington-from-stranger-things-with-bat.jpg"
          alt="Steve"
          width={170}
          height={170}
          className="rounded-lg"
        />
      </div>

      {/* Floating Vecna - Mid bottom */}
      <div
        className="absolute bottom-10 right-1/3 opacity-10 animate-drift"
        style={{
          transform: `translate(${mousePosition.x * -0.4}px, ${mousePosition.y * -0.4}px)`,
          transition: "transform 0.3s ease-out",
          animationDelay: "7s",
        }}
      >
        <Image
          src="/vecna-villain-from-stranger-things-season-4.jpg"
          alt="Vecna"
          width={195}
          height={195}
          className="rounded-lg"
        />
      </div>
    </div>
  )
}
