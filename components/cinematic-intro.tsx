"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

export default function CinematicIntro() {
  const [show, setShow] = useState(true)
  const [fadeOut, setFadeOut] = useState(false)
  const [strangerLetters, setStrangerLetters] = useState<Array<{ char: string; visible: boolean; glitch: boolean }>>([])
  const [thingsLetters, setThingsLetters] = useState<Array<{ char: string; visible: boolean; glitch: boolean }>>([])
  const [currentImageIndex, setCurrentImageIndex] = useState(0)
  const strangerText = "STRANGER"
  const thingsText = "THINGS"

  const backgroundImages = [
    "/stranger-things-hero.jpg",
    "/cast-millie.jpg",
    "/cast-finn.jpg",
    "/cast-david.jpg",
    "/eleven-from-stranger-things-character-portrait-wit.jpg",
    "/demogorgon-monster-from-stranger-things-dark-silho.jpg",
    "/hawkins-laboratory-from-stranger-things-building-e.jpg",
    "/upside-down-world-from-stranger-things-dark-vines-.jpg",
    "/vecna-villain-from-stranger-things-season-4.jpg",
  ]

  useEffect(() => {
    const imageInterval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % backgroundImages.length)
    }, 400)

    const strangerArray = strangerText.split("").map((char) => ({
      char,
      visible: false,
      glitch: false,
    }))

    const thingsArray = thingsText.split("").map((char) => ({
      char,
      visible: false,
      glitch: false,
    }))

    let currentIndex = 0

    // Type STRANGER
    const typingInterval1 = setInterval(() => {
      if (currentIndex < strangerText.length) {
        strangerArray[currentIndex].visible = true
        strangerArray[currentIndex].glitch = true
        setStrangerLetters([...strangerArray])

        setTimeout(() => {
          strangerArray[currentIndex].glitch = false
          setStrangerLetters([...strangerArray])
        }, 100)

        currentIndex++
      } else {
        clearInterval(typingInterval1)

        // Then type THINGS after a brief pause
        setTimeout(() => {
          let thingsIndex = 0
          const typingInterval2 = setInterval(() => {
            if (thingsIndex < thingsText.length) {
              thingsArray[thingsIndex].visible = true
              thingsArray[thingsIndex].glitch = true
              setThingsLetters([...thingsArray])

              setTimeout(() => {
                thingsArray[thingsIndex].glitch = false
                setThingsLetters([...thingsArray])
              }, 100)

              thingsIndex++
            } else {
              clearInterval(typingInterval2)
            }
          }, 120)
        }, 200)
      }
    }, 120)

    const timer1 = setTimeout(() => {
      setFadeOut(true)
    }, 5500)

    const timer2 = setTimeout(() => {
      setShow(false)
    }, 6000)

    return () => {
      clearInterval(imageInterval)
      clearTimeout(timer1)
      clearTimeout(timer2)
    }
  }, [])

  if (!show) return null

  return (
    <div
      className={`fixed inset-0 z-[9999] bg-black flex items-center justify-center transition-opacity duration-500 ${
        fadeOut ? "opacity-0" : "opacity-100"
      }`}
    >
      {backgroundImages.map((img, index) => (
        <div
          key={img}
          className={`absolute inset-0 transition-opacity duration-300 ${
            index === currentImageIndex ? "opacity-60" : "opacity-0"
          }`}
        >
          <Image
            src={img || "/placeholder.svg"}
            alt=""
            fill
            className="object-cover animate-[zoom_6s_ease-in-out_infinite]"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/70" />
        </div>
      ))}

      <div className="absolute inset-0 bg-gradient-radial from-transparent via-red-950/30 to-black/80" />

      <div className="absolute inset-0 opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255, 50, 50, 0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(255, 50, 50, 0.3) 1px, transparent 1px)",
            backgroundSize: "50px 50px",
          }}
        />
      </div>

      <div className="relative flex flex-col items-center gap-12 z-10">
        <div className="absolute inset-0 bg-red-600/40 blur-[150px] animate-pulse" />
        <div
          className="absolute inset-0 bg-orange-600/30 blur-[120px]"
          style={{
            animationName: "pulse",
            animationDuration: "2s",
            animationTimingFunction: "cubic-bezier(0.4, 0, 0.6, 1)",
            animationIterationCount: "infinite",
            animationDelay: "0.5s",
          }}
        />
        <div
          className="absolute inset-0 bg-red-500/30 blur-3xl"
          style={{
            animationName: "pulse",
            animationDuration: "2s",
            animationTimingFunction: "cubic-bezier(0.4, 0, 0.6, 1)",
            animationIterationCount: "infinite",
            animationDelay: "0.3s",
          }}
        />
        <div
          className="absolute inset-0 bg-red-600/20 blur-[100px]"
          style={{
            animationName: "pulse",
            animationDuration: "2s",
            animationTimingFunction: "cubic-bezier(0.4, 0, 0.6, 1)",
            animationIterationCount: "infinite",
            animationDelay: "0.6s",
          }}
        />

        <div className="relative flex flex-col items-center gap-4">
          <div className="absolute -inset-8 bg-red-500/30 blur-3xl animate-pulse" />
          <div
            className="absolute -inset-8 bg-orange-500/20 blur-3xl"
            style={{
              animationName: "pulse",
              animationDuration: "2s",
              animationTimingFunction: "cubic-bezier(0.4, 0, 0.6, 1)",
              animationIterationCount: "infinite",
              animationDelay: "0.3s",
            }}
          />
          <div
            className="absolute -inset-12 bg-red-600/20 blur-[100px]"
            style={{
              animationName: "pulse",
              animationDuration: "2s",
              animationTimingFunction: "cubic-bezier(0.4, 0, 0.6, 1)",
              animationIterationCount: "infinite",
              animationDelay: "0.6s",
            }}
          />

          {/* STRANGER line */}
          <h1
            className="relative z-10 text-5xl md:text-7xl lg:text-8xl font-bold tracking-[0.3em] flex justify-center px-4"
            style={{
              fontFamily: "monospace",
            }}
          >
            {strangerLetters.map((letter, index) => (
              <span
                key={index}
                className={`inline-block transition-all duration-500 ${
                  letter.visible ? "opacity-100 scale-100" : "opacity-0 scale-0"
                } ${letter.glitch ? "animate-glitch" : ""}`}
                style={{
                  color: "#ff3232",
                  textShadow: letter.visible
                    ? `0 0 10px rgba(255, 50, 50, 1),
                       0 0 20px rgba(255, 50, 50, 0.9),
                       0 0 30px rgba(255, 50, 50, 0.7),
                       0 0 40px rgba(255, 50, 50, 0.5),
                       0 0 70px rgba(255, 50, 50, 0.3),
                       0 0 100px rgba(255, 50, 50, 0.2),
                       0 0 150px rgba(255, 50, 50, 0.1),
                       ${letter.glitch ? "3px 3px 0px rgba(0, 255, 255, 0.6), -3px -3px 0px rgba(255, 255, 0, 0.6)" : ""}`
                    : "none",
                  filter: letter.visible ? "brightness(1.4) contrast(1.3) saturate(1.2)" : "none",
                  animationName: letter.visible ? "flicker" : "none",
                  animationDuration: "2s",
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                  animationDelay: `${index * 0.1}s`,
                  transform: letter.glitch ? "translate(3px, -3px) scale(1.05)" : "none",
                }}
              >
                {letter.char}
              </span>
            ))}
          </h1>

          {/* THINGS line */}
          <h1
            className="relative z-10 text-5xl md:text-7xl lg:text-8xl font-bold tracking-[0.3em] flex justify-center px-4"
            style={{
              fontFamily: "monospace",
            }}
          >
            {thingsLetters.map((letter, index) => (
              <span
                key={index}
                className={`inline-block transition-all duration-500 ${
                  letter.visible ? "opacity-100 scale-100" : "opacity-0 scale-0"
                } ${letter.glitch ? "animate-glitch" : ""}`}
                style={{
                  color: "#ff3232",
                  textShadow: letter.visible
                    ? `0 0 10px rgba(255, 50, 50, 1),
                       0 0 20px rgba(255, 50, 50, 0.9),
                       0 0 30px rgba(255, 50, 50, 0.7),
                       0 0 40px rgba(255, 50, 50, 0.5),
                       0 0 70px rgba(255, 50, 50, 0.3),
                       0 0 100px rgba(255, 50, 50, 0.2),
                       0 0 150px rgba(255, 50, 50, 0.1),
                       ${letter.glitch ? "3px 3px 0px rgba(0, 255, 255, 0.6), -3px -3px 0px rgba(255, 255, 0, 0.6)" : ""}`
                    : "none",
                  filter: letter.visible ? "brightness(1.4) contrast(1.3) saturate(1.2)" : "none",
                  animationName: letter.visible ? "flicker" : "none",
                  animationDuration: "2s",
                  animationTimingFunction: "linear",
                  animationIterationCount: "infinite",
                  animationDelay: `${index * 0.1}s`,
                  transform: letter.glitch ? "translate(3px, -3px) scale(1.05)" : "none",
                }}
              >
                {letter.char}
              </span>
            ))}
          </h1>

          {/* Electric spark particles */}
          {[...strangerLetters, ...thingsLetters]
            .filter((l) => l.visible)
            .map((_, index) => (
              <div
                key={`spark-${index}`}
                className="absolute w-2 h-2 bg-red-400 rounded-full animate-spark shadow-[0_0_10px_rgba(255,50,50,1)]"
                style={{
                  left: `${(index / (strangerLetters.length + thingsLetters.length)) * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                }}
              />
            ))}
        </div>

        <div className="flex gap-4 relative">
          <div className="absolute -inset-6 bg-red-500/40 blur-2xl animate-pulse" />
          {[0, 0.15, 0.3].map((delay, i) => (
            <div
              key={i}
              className="relative w-5 h-5 bg-red-500 rounded-full animate-bounce shadow-[0_0_30px_rgba(255,50,50,1),0_0_60px_rgba(255,50,50,0.5)]"
              style={{ animationDelay: `${delay}s` }}
            />
          ))}
        </div>

        <div className="relative">
          <p
            className="text-red-500 text-2xl tracking-[0.5em] animate-pulse font-bold"
            style={{
              textShadow:
                "0 0 15px rgba(255, 50, 50, 1), 0 0 30px rgba(255, 50, 50, 0.7), 0 0 45px rgba(255, 50, 50, 0.4)",
            }}
          >
            LOADING...
          </p>
        </div>
      </div>

      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute w-full h-[3px] bg-white/15 animate-[scanline_6s_linear_infinite] shadow-[0_0_10px_rgba(255,255,255,0.3)]" />
      </div>
    </div>
  )
}
