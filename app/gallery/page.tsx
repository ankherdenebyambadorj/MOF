"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { galleryItems } from "@/data/gallery"

export default function GalleryPage() {
  const [selectedTab, setSelectedTab] = useState<"all" | "photo" | "video">("all")

  const filteredItems = selectedTab === "all" ? galleryItems : galleryItems.filter((item) => item.type === selectedTab)

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="border-b border-border bg-secondary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-6xl text-balance">Media Gallery</h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              Explore stunning photography and videos from MOF events
            </p>
          </div>
        </section>

        {/* Gallery */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <Tabs defaultValue="all" className="w-full" onValueChange={(v) => setSelectedTab(v as typeof selectedTab)}>
              <TabsList className="mb-8 grid w-full max-w-md grid-cols-3">
                <TabsTrigger value="all">All Media</TabsTrigger>
                <TabsTrigger value="photo">Photos</TabsTrigger>
                <TabsTrigger value="video">Videos</TabsTrigger>
              </TabsList>

              <TabsContent value={selectedTab} className="mt-0">
                <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {filteredItems.map((item) => (
                    <Link key={item.id} href={`/gallery/${item.id}`}>
                      <div className="group relative aspect-square overflow-hidden rounded-lg border border-border bg-card">
                        <Image
                          src={item.thumbnail || "/placeholder.svg"}
                          alt={item.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent opacity-0 transition-opacity group-hover:opacity-100">
                          <div className="absolute bottom-0 left-0 right-0 p-4">
                            <h3 className="font-serif text-lg font-semibold text-foreground">{item.title}</h3>
                            <p className="mt-1 text-sm text-muted-foreground">{item.category}</p>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
