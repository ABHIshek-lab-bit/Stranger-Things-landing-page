"use client"

import { Card, CardContent } from "@/components/ui/card"
import { Star } from "lucide-react"
import Image from "next/image"
import { useEffect, useState } from "react"

const testimonials = [
  {
    name: "The New York Times",
    role: "Entertainment Review",
    content:
      '"A love letter to the supernatural classics of the 80s, Stranger Things is a must-watch phenomenon that transcends generations."',
    rating: 5,
    image: "/newspaper-logo.jpg",
  },
  {
    name: "Rolling Stone",
    role: "TV Critic",
    content:
      '"With its perfect blend of horror, heart, and nostalgia, Stranger Things has become the defining show of the streaming era."',
    rating: 5,
    image: "/music-magazine.jpg",
  },
  {
    name: "IGN",
    role: "Entertainment",
    content:
      '"Masterfully crafted with stunning performances, especially from Millie Bobby Brown. A thrilling ride from start to finish."',
    rating: 5,
    image: "/gaming-entertainment-logo.jpg",
  },
]

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="relative py-24 lg:py-32 overflow-hidden">
      {/* Background accent */}
      <div className="absolute inset-0 bg-secondary/30" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-pulse" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl mx-auto text-center mb-16 space-y-4">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight">Critical Acclaim</h2>
          <p className="text-lg md:text-xl text-muted-foreground">
            {"See what critics are saying about the show that's captivating millions"}
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative h-[400px] md:h-[300px]">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className={`absolute inset-0 bg-card/80 backdrop-blur-md border-border/50 transition-all duration-700 ${
                  index === currentIndex
                    ? "opacity-100 translate-x-0 scale-100"
                    : index < currentIndex
                      ? "opacity-0 -translate-x-full scale-95"
                      : "opacity-0 translate-x-full scale-95"
                }`}
              >
                <CardContent className="p-8 md:p-12 flex flex-col items-center text-center space-y-6">
                  <div className="flex gap-1">
                    {Array.from({ length: testimonial.rating }).map((_, i) => (
                      <Star key={i} className="w-6 h-6 fill-primary text-primary" />
                    ))}
                  </div>

                  <blockquote className="text-lg md:text-2xl font-medium leading-relaxed">
                    {testimonial.content}
                  </blockquote>

                  <div className="flex items-center gap-4">
                    <Image
                      src={testimonial.image || "/placeholder.svg"}
                      alt={testimonial.name}
                      width={60}
                      height={60}
                      className="rounded-full border-2 border-primary/30"
                    />
                    <div className="text-left">
                      <div className="font-semibold text-lg">{testimonial.name}</div>
                      <div className="text-sm text-muted-foreground">{testimonial.role}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Navigation dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "bg-primary w-8" : "bg-muted-foreground/30 hover:bg-muted-foreground/50"
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
