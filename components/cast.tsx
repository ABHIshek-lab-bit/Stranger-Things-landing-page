"use client"

import Image from "next/image"
import { useEffect, useRef, useState } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"

const castMembers = [
  {
    name: "Millie Bobby Brown",
    character: "Eleven / Jane Hopper",
    image: "/cast-millie.jpg",
    bio: "Eleven is a young girl with psychokinetic abilities who escaped from Hawkins Laboratory. She becomes central to the group's fight against the Upside Down and develops a close bond with Mike Wheeler.",
    powers: "Telekinesis, Remote Viewing, Biokinesis",
  },
  {
    name: "Finn Wolfhard",
    character: "Mike Wheeler",
    image: "/cast-finn.jpg",
    bio: "Mike is the leader of the group and the heart of the friend circle. He's compassionate, loyal, and becomes Eleven's closest companion and love interest throughout the series.",
    role: "The Leader",
  },
  {
    name: "Gaten Matarazzo",
    character: "Dustin Henderson",
    image: "/cast-gaten.jpg",
    bio: "Dustin is the comic relief and science enthusiast of the group. His positive attitude and intelligence make him invaluable, and he forms an unlikely friendship with Steve Harrington.",
    role: "The Brain",
  },
  {
    name: "Caleb McLaughlin",
    character: "Lucas Sinclair",
    image: "/cast-caleb.jpg",
    bio: "Lucas is the pragmatic and skeptical member of the group. He's protective of his friends and later develops a relationship with Max Mayfield.",
    role: "The Realist",
  },
  {
    name: "Noah Schnapp",
    character: "Will Byers",
    image: "/cast-noah.jpg",
    bio: "Will's disappearance in Season 1 sets the entire series in motion. His connection to the Upside Down makes him crucial to understanding the supernatural forces at play.",
    connection: "The Upside Down",
  },
  {
    name: "Sadie Sink",
    character: "Max Mayfield",
    image: "/cast-sadie.jpg",
    bio: "Max moves to Hawkins and becomes the newest member of the group. She's tough, skilled at arcade games, and brings a fresh dynamic to the friend circle.",
    specialty: "Skateboarding, Arcade Champion",
  },
  {
    name: "Winona Ryder",
    character: "Joyce Byers",
    image: "/cast-winona.jpg",
    bio: "Joyce is Will and Jonathan's mother who will stop at nothing to protect her sons. Her determination and maternal instincts make her a fierce force against the Upside Down.",
    role: "The Fierce Mother",
  },
  {
    name: "David Harbour",
    character: "Jim Hopper",
    image: "/cast-david.jpg",
    bio: "Hopper is Hawkins' Chief of Police who becomes a father figure to Eleven. His investigative skills and protective nature make him essential to fighting the supernatural threats.",
    role: "The Protector",
  },
]

export default function Cast() {
  const sectionRef = useRef<HTMLElement>(null)
  const [selectedCast, setSelectedCast] = useState<(typeof castMembers)[0] | null>(null)
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cards = entry.target.querySelectorAll(".cast-card")
            cards.forEach((card, index) => {
              setTimeout(() => {
                card.classList.add("visible")
              }, index * 100)
            })
          }
        })
      },
      { threshold: 0.1 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <section ref={sectionRef} className="relative py-24 px-4 overflow-hidden z-20">
        <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />

        <div className="container mx-auto relative z-10">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4 text-primary animate-flicker">
              Meet The Cast
            </h2>
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto">
              The talented actors who bring Hawkins to life
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8 max-w-7xl mx-auto">
            {castMembers.map((member, index) => (
              <div
                key={index}
                className="cast-card opacity-0 translate-y-8 transition-all duration-700 group cursor-pointer"
                onClick={() => setSelectedCast(member)}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="relative overflow-hidden rounded-lg border border-primary/20 bg-secondary/50 backdrop-blur-sm hover:border-primary/60 transition-all duration-300 hover:scale-105 transform-gpu hover:shadow-[0_0_30px_rgba(220,38,38,0.4)]">
                  <div className="aspect-[3/4] relative overflow-hidden">
                    <Image
                      src={member.image || "/placeholder.svg"}
                      alt={member.name}
                      fill
                      className="object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-background via-background/50 to-transparent opacity-90 group-hover:opacity-70 transition-opacity duration-300" />

                    {hoveredIndex === index && (
                      <div className="absolute inset-0 bg-background/95 flex items-center justify-center p-4 animate-in fade-in duration-200">
                        <div className="text-center space-y-2">
                          <p className="text-sm text-primary font-semibold">Click to learn more</p>
                          <p className="text-xs text-muted-foreground">Character details & bio</p>
                        </div>
                      </div>
                    )}
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4 space-y-1">
                    <h3 className="font-bold text-lg text-foreground">{member.name}</h3>
                    <p className="text-sm text-primary">{member.character}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Dialog open={!!selectedCast} onOpenChange={() => setSelectedCast(null)}>
        <DialogContent className="max-w-2xl border-primary/30 bg-background/95 backdrop-blur-xl">
          {selectedCast && (
            <>
              <DialogHeader>
                <DialogTitle className="text-3xl text-primary">{selectedCast.name}</DialogTitle>
                <DialogDescription className="text-xl text-accent">as {selectedCast.character}</DialogDescription>
              </DialogHeader>
              <div className="space-y-6 mt-4">
                <div className="relative h-64 rounded-lg overflow-hidden">
                  <Image
                    src={selectedCast.image || "/placeholder.svg"}
                    alt={selectedCast.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <p className="text-foreground/80 leading-relaxed">{selectedCast.bio}</p>
                {selectedCast.powers && (
                  <div className="flex items-start gap-2">
                    <span className="text-sm font-semibold text-primary">Powers:</span>
                    <span className="text-sm text-muted-foreground">{selectedCast.powers}</span>
                  </div>
                )}
                {selectedCast.role && (
                  <div className="flex items-start gap-2">
                    <span className="text-sm font-semibold text-primary">Role:</span>
                    <span className="text-sm text-muted-foreground">{selectedCast.role}</span>
                  </div>
                )}
                {selectedCast.specialty && (
                  <div className="flex items-start gap-2">
                    <span className="text-sm font-semibold text-primary">Specialty:</span>
                    <span className="text-sm text-muted-foreground">{selectedCast.specialty}</span>
                  </div>
                )}
                {selectedCast.connection && (
                  <div className="flex items-start gap-2">
                    <span className="text-sm font-semibold text-primary">Connection:</span>
                    <span className="text-sm text-muted-foreground">{selectedCast.connection}</span>
                  </div>
                )}
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </>
  )
}
