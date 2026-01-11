"use client"

import Link from "next/link"
import Image from "next/image"
import { ChevronRight } from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { posts } from "@/data/posts"
import { motion, useInView } from "framer-motion"
import { useRef, useState, useEffect } from "react"

export function PostsPreview() {
  const latestPosts = posts.slice(0, 3)
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, amount: 0.2 })

  const [currentIndex, setCurrentIndex] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % latestPosts.length)
    }, 4000)

    return () => clearInterval(timer)
  }, [latestPosts.length])

  return (
    <section ref={ref} className="py-20 md:py-28 bg-black">
      <div className="container mx-auto px-4">
        <div className="mb-12 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-serif text-3xl font-bold text-white md:text-4xl tracking-tight">Latest News</h2>
            <p className="mt-2 text-white/60">Stay updated with MOF announcements and events</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: 30 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <Link href="/posts">
              <Button
                variant="outline"
                size="lg"
                className="gap-2 bg-transparent border-white/20 text-white hover:bg-white/10"
              >
                See More
                <ChevronRight className="h-4 w-4" />
              </Button>
            </Link>
          </motion.div>
        </div>

        <div className="md:hidden relative">
          <div className="overflow-hidden">
            <motion.div
              className="flex transition-transform duration-700 ease-out"
              style={{ transform: `translateX(-${currentIndex * 100}%)` }}
            >
              {latestPosts.map((post) => (
                <div key={post.id} className="w-full flex-shrink-0 px-2">
                  <Link href={`/posts/${post.id}`}>
                    <Card className="group overflow-hidden bg-secondary border-white/10 hover:border-primary transition-all">
                      <div className="relative aspect-[16/10] overflow-hidden">
                        <Image
                          src={post.image || "/placeholder.svg"}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        <div className="absolute top-3 left-3 bg-primary/90 backdrop-blur-sm px-3 py-1 rounded-full">
                          <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                            Breaking News
                          </span>
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <div className="mb-2 flex items-center gap-2 text-[10px] text-white/50">
                          <span>{new Date(post.date).toLocaleDateString()}</span>
                          <span>•</span>
                          <span className="uppercase tracking-wider">{post.category}</span>
                        </div>
                        <h3 className="mb-1.5 font-serif text-base font-semibold text-white group-hover:text-primary transition-colors line-clamp-2 text-balance">
                          {post.title}
                        </h3>
                        <p className="text-xs text-white/60 line-clamp-2 leading-relaxed">{post.excerpt}</p>
                      </CardContent>
                    </Card>
                  </Link>
                </div>
              ))}
            </motion.div>
          </div>

          <div className="flex justify-center gap-2 mt-4">
            {latestPosts.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  index === currentIndex ? "w-8 bg-primary" : "w-1.5 bg-white/20"
                }`}
              />
            ))}
          </div>
        </div>
        {/* </CHANGE> */}

        <div className="hidden md:grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 40, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : { opacity: 0, y: 40, scale: 0.95 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.15 }}
            >
              <Link href={`/posts/${post.id}`}>
                <Card className="group h-full overflow-hidden bg-secondary border-white/10 transition-all hover:border-primary hover:shadow-lg hover:shadow-primary/10">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <Image
                      src={post.image || "/placeholder.svg"}
                      alt={post.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  </div>
                  <CardContent className="p-4">
                    <div className="mb-2 flex items-center gap-2 text-[11px] text-white/50">
                      <span>{new Date(post.date).toLocaleDateString()}</span>
                      <span>•</span>
                      <span className="uppercase tracking-wider">{post.category}</span>
                    </div>
                    <h3 className="mb-1.5 font-serif text-base font-semibold text-white group-hover:text-primary transition-colors line-clamp-2 text-balance leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-xs text-white/60 line-clamp-2 leading-relaxed">{post.excerpt}</p>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
        {/* </CHANGE> */}
      </div>
    </section>
  )
}
