import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Calendar, Tag } from "lucide-react"
import { galleryItems } from "@/data/gallery"

export function generateStaticParams() {
  return galleryItems.map((item) => ({
    slug: item.id,
  }))
}

export default function GalleryDetailPage({ params }: { params: { slug: string } }) {
  const item = galleryItems.find((i) => i.id === params.slug)

  if (!item) {
    notFound()
  }

  const relatedItems = galleryItems.filter((i) => i.id !== params.slug && i.category === item.category).slice(0, 4)

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <Link href="/gallery">
              <Button variant="ghost" className="mb-6 gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Gallery
              </Button>
            </Link>

            <div className="mx-auto max-w-6xl">
              {/* Main Image/Video */}
              <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-card">
                <Image src={item.url || "/placeholder.svg"} alt={item.title} fill className="object-cover" />
              </div>

              {/* Metadata */}
              <div className="mt-8">
                <div className="mb-4 inline-block rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground">
                  {item.type.charAt(0).toUpperCase() + item.type.slice(1)}
                </div>

                <h1 className="mb-4 font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
                  {item.title}
                </h1>

                <div className="mb-6 flex flex-wrap gap-6 text-muted-foreground">
                  <div className="flex items-center gap-2">
                    <Calendar className="h-5 w-5" />
                    <span>{new Date(item.date).toLocaleDateString()}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Tag className="h-5 w-5" />
                    <span>{item.category}</span>
                  </div>
                </div>

                <p className="text-lg leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            </div>
          </div>
        </section>

        {/* Related Media */}
        {relatedItems.length > 0 && (
          <section className="border-t border-border bg-secondary py-12 md:py-16">
            <div className="container mx-auto px-4">
              <h2 className="mb-8 font-serif text-3xl font-bold text-foreground">Related Media</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {relatedItems.map((i) => (
                  <Link key={i.id} href={`/gallery/${i.id}`}>
                    <Card className="group overflow-hidden border-border transition-all hover:border-primary">
                      <div className="relative aspect-square overflow-hidden">
                        <Image
                          src={i.thumbnail || "/placeholder.svg"}
                          alt={i.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <CardContent className="p-4">
                        <h3 className="font-serif text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                          {i.title}
                        </h3>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
    </div>
  )
}
