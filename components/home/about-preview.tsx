"use client"

import Link from "next/link"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ChevronRight } from "lucide-react"
import { motion } from "framer-motion"
import { useInView } from "framer-motion"
import { useRef } from "react"

export function AboutPreview() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.3 })

  return (
    <section ref={ref} className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-12 lg:gap-16 items-center">
          {/* Left: Text Content */}
          <motion.div
            className="lg:flex-1 space-y-6"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -50 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="space-y-4">
              <motion.h2
                className="font-serif text-3xl font-bold text-foreground md:text-5xl text-balance"
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                About the Mongolian Off-Road Federation
              </motion.h2>
              <motion.div
                className="h-1 w-20 bg-primary rounded-full"
                initial={{ width: 0 }}
                animate={isInView ? { width: 80 } : { width: 0 }}
                transition={{ duration: 0.8, delay: 0.4 }}
              />
            </div>

            <motion.div
              className="space-y-4 text-muted-foreground leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.5 }}
            >
              <p className="text-lg">
                The official governing body for off-road motorsports in Mongolia, dedicated to promoting and developing
                the sport across our vast and challenging landscapes.
              </p>
              <p>
                We organize premier racing events that showcase the best of Mongolian terrain and driving excellence,
                from the Gobi Desert dunes to the rolling steppes of the north. Our mission is to foster a thriving
                motorsports community while maintaining the highest standards of safety and sportsmanship.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
              transition={{ duration: 0.6, delay: 0.7 }}
            >
              <Link href="/about">
                <Button size="lg" className="gap-2 mt-2">
                  Read More About MOF
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>
          </motion.div>

          {/* Right: Image with animation */}
          <motion.div
            className="lg:flex-1 w-full relative aspect-[4/3] lg:aspect-square overflow-hidden rounded-lg"
            initial={{ opacity: 0, x: 50, scale: 0.9 }}
            animate={isInView ? { opacity: 1, x: 0, scale: 1 } : { opacity: 0, x: 50, scale: 0.9 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <Image
              src="/off-road-vehicles-racing-through-gobi-desert-lands.jpg"
              alt="Mongolian Off-Road Racing"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
