"use client"

import Image from "next/image"
import Link from "next/link"
import { sponsors } from "@/data/sponsors"
import { motion, useInView } from "framer-motion"
import { useRef } from "react"

export function SponsorCarousel() {
  const sortedSponsors = [...sponsors].sort((a, b) => {
    const tierOrder = { platinum: 0, gold: 1, silver: 2 }
    return tierOrder[a.tier as keyof typeof tierOrder] - tierOrder[b.tier as keyof typeof tierOrder]
  })
  const duplicatedSponsors = [...sortedSponsors, ...sortedSponsors, ...sortedSponsors]

  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.5 })

  return (
    <section ref={ref} className="py-12 md:py-16 overflow-hidden border-y border-white/5 bg-black/50">
      <div className="container mx-auto px-4 mb-8">
        <motion.h2
          className="text-center font-serif text-xl font-semibold text-white/80 tracking-wide uppercase"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.6 }}
        >
          Official Partners
        </motion.h2>
      </div>

      <motion.div
        className="relative"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : { opacity: 0 }}
        transition={{ duration: 0.8, delay: 0.3 }}
      >
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black/50 to-transparent z-10 pointer-events-none"></div>
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black/50 to-transparent z-10 pointer-events-none"></div>

        <div className="flex animate-scroll gap-16">
          {duplicatedSponsors.map((sponsor, index) => (
            <Link
              key={`${sponsor.id}-${index}`}
              href={sponsor.website || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-20 w-40 flex-shrink-0 items-center justify-center transition-all hover:scale-110 group"
            >
              <div className="relative h-full w-full grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300">
                <Image src={sponsor.logo || "/placeholder.svg"} alt={sponsor.name} fill className="object-contain" />
              </div>
            </Link>
          ))}
        </div>
      </motion.div>

      <style jsx>{`
        @keyframes scroll {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-33.333%);
          }
        }

        .animate-scroll {
          animation: scroll 40s linear infinite;
        }

        .animate-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  )
}
