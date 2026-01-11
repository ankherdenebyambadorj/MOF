"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import type { Trailer } from "@/data/trailers"

interface HeroCarouselProps {
  trailers: Trailer[]
}

export function HeroCarousel({ trailers }: HeroCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isAutoPlaying, setIsAutoPlaying] = useState(true)

  useEffect(() => {
    if (!isAutoPlaying) return

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % trailers.length)
    }, 6000)

    return () => clearInterval(timer)
  }, [trailers.length, isAutoPlaying])

  const goToPrevious = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev - 1 + trailers.length) % trailers.length)
  }

  const goToNext = () => {
    setIsAutoPlaying(false)
    setCurrentIndex((prev) => (prev + 1) % trailers.length)
  }

  const goToSlide = (index: number) => {
    setIsAutoPlaying(false)
    setCurrentIndex(index)
  }

  const currentTrailer = trailers[currentIndex]

  return (
    <div className="relative h-[80vh] min-h-[600px] w-full overflow-hidden bg-black">
      {/* Slides */}
      <div className="relative h-full w-full">
        {trailers.map((trailer, index) => (
          <div
            key={trailer.id}
            className={`absolute inset-0 transition-all duration-1000 ${
              index === currentIndex ? "opacity-100 scale-100" : "opacity-0 scale-105"
            }`}
          >
            <Image
              src={trailer.thumbnailUrl || "/placeholder.svg"}
              alt={trailer.title}
              fill
              className="object-cover"
              priority={index === 0}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/60 to-black/20" />
          </div>
        ))}
      </div>

      {/* Content */}
      <div className="absolute inset-0 flex items-end">
        <div className="container mx-auto px-4 pb-20 md:pb-24">
          <div className="max-w-3xl space-y-6">
            <h1 className="font-serif text-4xl font-bold text-white md:text-6xl lg:text-7xl text-balance animate-fade-in tracking-tight">
              {currentTrailer.title}
            </h1>
            <p className="text-lg text-white/80 md:text-xl leading-relaxed animate-fade-in max-w-2xl">
              {currentTrailer.description}
            </p>
            <Link href={`/trailers/${currentTrailer.id}`}>
              <Button size="lg" className="bg-primary text-white hover:bg-primary/90 animate-fade-in mt-2 px-8 h-12">
                View Details
              </Button>
            </Link>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={goToPrevious}
        className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 rounded-full bg-white/10 backdrop-blur-sm p-3 transition-all hover:bg-white/20 border border-white/20"
        aria-label="Previous slide"
      >
        <ChevronLeft className="h-6 w-6 text-white" />
      </button>
      <button
        onClick={goToNext}
        className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 rounded-full bg-white/10 backdrop-blur-sm p-3 transition-all hover:bg-white/20 border border-white/20"
        aria-label="Next slide"
      >
        <ChevronRight className="h-6 w-6 text-white" />
      </button>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 flex -translate-x-1/2 gap-3">
        {trailers.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`h-2 rounded-full transition-all ${
              index === currentIndex ? "w-12 bg-primary" : "w-2 bg-white/40 hover:bg-white/60"
            }`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  )
}
