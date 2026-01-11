import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import { trailers } from "@/data/trailers"

export function generateStaticParams() {
  return trailers.map((trailer) => ({
    slug: trailer.id,
  }))
}

export default function TrailerDetailPage({ params }: { params: { slug: string } }) {
  const trailer = trailers.find((t) => t.id === params.slug)

  if (!trailer) {
    notFound()
  }

  const otherTrailers = trailers.filter((t) => t.id !== params.slug)

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <Link href="/">
              <Button variant="ghost" className="mb-6 gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Home
              </Button>
            </Link>

            <div className="mx-auto max-w-6xl">
              {/* Main Media */}
              <div className="relative aspect-video w-full overflow-hidden rounded-lg border border-border bg-card">
                <Image src={trailer.mediaUrl || "/placeholder.svg"} alt={trailer.title} fill className="object-cover" />
              </div>

              {/* Content */}
              <div className="mt-8">
                <div className="mb-4 inline-block rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground">
                  {trailer.type.charAt(0).toUpperCase() + trailer.type.slice(1)}
                </div>

                <h1 className="mb-4 font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
                  {trailer.title}
                </h1>

                <p className="text-lg leading-relaxed text-muted-foreground">{trailer.description}</p>

                <div className="mt-8">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Learn More About This Event
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Other Trailers */}
        {otherTrailers.length > 0 && (
          <section className="border-t border-border bg-secondary py-12 md:py-16">
            <div className="container mx-auto px-4">
              <h2 className="mb-8 font-serif text-3xl font-bold text-foreground">More Highlights</h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {otherTrailers.map((t) => (
                  <Link key={t.id} href={`/trailers/${t.id}`}>
                    <Card className="group overflow-hidden border-border transition-all hover:border-primary">
                      <div className="relative aspect-video overflow-hidden">
                        <Image
                          src={t.thumbnailUrl || "/placeholder.svg"}
                          alt={t.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                          {t.title}
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground">{t.description}</p>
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
