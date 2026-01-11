"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Calendar, MapPin, Tag } from "lucide-react"
import { competitions } from "@/data/competitions"

export default function CalendarPage() {
  const [filter, setFilter] = useState<string>("all")

  const categories = ["all", ...Array.from(new Set(competitions.map((c) => c.category)))]

  const filteredCompetitions = filter === "all" ? competitions : competitions.filter((c) => c.category === filter)

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="border-b border-border bg-secondary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-6xl text-balance">
              Competition Calendar
            </h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              Discover all upcoming and past off-road racing events in Mongolia
            </p>
          </div>
        </section>

        {/* Filters */}
        <section className="border-b border-border py-6">
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={filter === category ? "default" : "outline"}
                  size="sm"
                  onClick={() => setFilter(category)}
                  className={filter === category ? "bg-primary text-primary-foreground" : ""}
                >
                  {category.charAt(0).toUpperCase() + category.slice(1)}
                </Button>
              ))}
            </div>
          </div>
        </section>

        {/* Competitions Grid */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredCompetitions.map((competition) => (
                <Link key={competition.id} href={`/calendar/${competition.id}`}>
                  <Card className="group h-full overflow-hidden border-border transition-all hover:border-primary hover:shadow-lg">
                    <div className="relative aspect-video overflow-hidden">
                      <Image
                        src={competition.image || "/placeholder.svg"}
                        alt={competition.title}
                        fill
                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                      />
                      <div
                        className={`absolute right-2 top-2 rounded-full px-3 py-1 text-xs font-semibold ${
                          competition.status === "upcoming"
                            ? "bg-primary text-primary-foreground"
                            : competition.status === "ongoing"
                              ? "bg-accent text-accent-foreground"
                              : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {competition.status.charAt(0).toUpperCase() + competition.status.slice(1)}
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="mb-3 flex flex-col gap-2 text-sm text-muted-foreground">
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          <span>{new Date(competition.date).toLocaleDateString()}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <MapPin className="h-4 w-4" />
                          <span>{competition.location}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <Tag className="h-4 w-4" />
                          <span>{competition.category}</span>
                        </div>
                      </div>
                      <h3 className="mb-2 font-serif text-xl font-semibold text-foreground group-hover:text-primary transition-colors">
                        {competition.title}
                      </h3>
                      <p className="text-sm text-muted-foreground line-clamp-2">{competition.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
