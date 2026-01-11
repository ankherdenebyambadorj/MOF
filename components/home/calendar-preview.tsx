"use client"

import Link from "next/link"
import { Calendar, MapPin, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { competitions } from "@/data/competitions"
import { useState, useRef } from "react"
import { motion, useInView } from "framer-motion"

export function CalendarPreview() {
  const [selectedYear, setSelectedYear] = useState(2026)
  const years = [2026, 2025, 2024]
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const upcomingCompetitions = competitions.filter((c) => new Date(c.date).getFullYear() === selectedYear).slice(0, 6)

  const getCategoryBadge = (category: string) => {
    const colors: Record<string, string> = {
      Pro: "bg-primary/20 text-primary border-primary/30",
      Amateur: "bg-accent/20 text-accent-foreground border-accent/30",
      Enthusiast: "bg-muted text-muted-foreground border-border",
      Open: "bg-foreground/10 text-foreground border-foreground/20",
    }
    return colors[category] || colors["Open"]
  }

  return (
    <section ref={ref} className="py-20 md:py-28 bg-black">
      <div className="container mx-auto px-4">
        <div className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl font-bold text-white md:text-4xl tracking-tight">
              MOF – {selectedYear} Competition Calendar
            </h2>
            <p className="mt-2 text-white/60">Official racing schedule and events</p>
          </motion.div>
          <motion.div
            className="flex flex-wrap items-center gap-3"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <div className="flex items-center gap-2 overflow-x-auto pb-2">
              {years.map((year) => (
                <button
                  key={year}
                  onClick={() => setSelectedYear(year)}
                  className={`px-4 py-2 text-sm font-medium rounded-md transition-all whitespace-nowrap ${
                    selectedYear === year
                      ? "bg-primary text-white"
                      : "bg-secondary text-white/70 hover:bg-secondary/80 hover:text-white"
                  }`}
                >
                  {year}
                </button>
              ))}
            </div>
            <Link href="/calendar">
              <Button
                variant="outline"
                size="sm"
                className="gap-2 bg-transparent border-white/20 text-white hover:bg-white/10"
              >
                Full Calendar
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="overflow-x-auto"
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <div className="min-w-full border border-white/10 rounded-lg overflow-hidden">
            {/* Table Header */}
            <div className="grid grid-cols-12 gap-4 bg-secondary/50 px-6 py-4 text-sm font-semibold text-white/80 border-b border-white/10">
              <div className="col-span-7 md:col-span-4">Competition Name</div>
              <div className="col-span-5 md:col-span-2">Date</div>
              <div className="hidden md:block md:col-span-4">Location</div>
              <div className="hidden md:block md:col-span-2">Category</div>
            </div>

            {/* Table Body */}
            <div className="divide-y divide-white/5">
              {upcomingCompetitions.map((competition, index) => {
                const date = new Date(competition.date)
                const month = date.toLocaleDateString("en-US", { month: "short" })
                const day = date.getDate()

                return (
                  <motion.div
                    key={competition.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
                    transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  >
                    <Link
                      href={`/calendar/${competition.id}`}
                      className="grid grid-cols-12 gap-4 px-6 py-5 transition-all hover:bg-primary/5 group relative block"
                    >
                      {/* Subtle year background */}
                      <div className="absolute right-8 top-1/2 -translate-y-1/2 text-8xl font-bold text-white/[0.02] pointer-events-none">
                        {selectedYear}
                      </div>

                      <div className="col-span-7 md:col-span-4 relative z-10">
                        <h3 className="font-semibold text-white group-hover:text-primary transition-colors text-balance">
                          {competition.title}
                        </h3>
                      </div>

                      <div className="col-span-5 md:col-span-2 flex items-center gap-2 text-white/60 relative z-10">
                        <Calendar className="h-4 w-4 flex-shrink-0" />
                        <span className="text-sm">
                          {month} {day}
                        </span>
                      </div>

                      <div className="hidden md:flex md:col-span-4 items-center gap-2 text-white/60 relative z-10">
                        <MapPin className="h-4 w-4 flex-shrink-0" />
                        <span className="text-sm truncate">{competition.location}</span>
                      </div>

                      <div className="hidden md:flex md:col-span-2 items-center relative z-10">
                        <span
                          className={`px-3 py-1 text-xs font-medium rounded-full border ${getCategoryBadge(competition.category)}`}
                        >
                          {competition.category}
                        </span>
                      </div>
                    </Link>
                  </motion.div>
                )
              })}
            </div>
          </div>
        </motion.div>

        {upcomingCompetitions.length === 0 && (
          <div className="text-center py-12 text-white/40">No competitions scheduled for {selectedYear}</div>
        )}
      </div>
    </section>
  )
}
