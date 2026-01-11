import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowLeft, Calendar, User } from "lucide-react"
import { posts } from "@/data/posts"

export function generateStaticParams() {
  return posts.map((post) => ({
    slug: post.id,
  }))
}

export default function PostDetailPage({ params }: { params: { slug: string } }) {
  const post = posts.find((p) => p.id === params.slug)

  if (!post) {
    notFound()
  }

  const relatedPosts = posts.filter((p) => p.id !== params.slug && p.category === post.category).slice(0, 3)

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Image */}
        <section className="relative h-[60vh] w-full">
          <Image src={post.image || "/placeholder.svg"} alt={post.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </section>

        {/* Content */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <Link href="/posts">
              <Button variant="ghost" className="mb-6 gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Posts
              </Button>
            </Link>

            <article className="mx-auto max-w-4xl">
              <div className="mb-4 inline-block rounded-full bg-primary px-4 py-1 text-sm font-semibold text-primary-foreground">
                {post.category}
              </div>

              <h1 className="mb-6 font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
                {post.title}
              </h1>

              <div className="mb-8 flex flex-wrap gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>{new Date(post.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <User className="h-5 w-5" />
                  <span>{post.author}</span>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-xl leading-relaxed text-foreground">{post.excerpt}</p>

                <p className="mt-6 leading-relaxed text-muted-foreground">
                  The Mongolian Off-Road Federation is proud to announce major developments for the upcoming season. Our
                  commitment to excellence in motorsport continues with enhanced safety measures, exciting new
                  competition formats, and expanded opportunities for both experienced racers and newcomers to the
                  sport.
                </p>

                <p className="leading-relaxed text-muted-foreground">
                  This year marks a significant milestone in our journey to establish Mongolia as a premier destination
                  for off-road racing. With the support of our partners and the dedication of our community, we're
                  setting new standards for competition quality and participant experience.
                </p>

                <h2 className="mt-8 font-serif text-2xl font-bold text-foreground">Key Highlights</h2>
                <ul className="list-disc space-y-2 text-muted-foreground">
                  <li>Enhanced safety protocols for all participants</li>
                  <li>New competition categories to welcome more racers</li>
                  <li>Improved track facilities and support infrastructure</li>
                  <li>Expanded media coverage and international partnerships</li>
                </ul>

                <p className="mt-6 leading-relaxed text-muted-foreground">
                  We invite all members of the off-road racing community to join us in celebrating these achievements
                  and participating in what promises to be our most exciting season yet. Stay tuned for more updates as
                  we prepare for the upcoming events.
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Related Posts */}
        {relatedPosts.length > 0 && (
          <section className="border-t border-border bg-secondary py-12 md:py-16">
            <div className="container mx-auto px-4">
              <h2 className="mb-8 font-serif text-3xl font-bold text-foreground">Related Articles</h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((p) => (
                  <Link key={p.id} href={`/posts/${p.id}`}>
                    <Card className="group overflow-hidden border-border transition-all hover:border-primary">
                      <div className="relative aspect-video overflow-hidden">
                        <Image
                          src={p.image || "/placeholder.svg"}
                          alt={p.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                          {p.title}
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground">{new Date(p.date).toLocaleDateString()}</p>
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
