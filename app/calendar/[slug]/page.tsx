import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Calendar, MapPin, Tag, ArrowLeft } from "lucide-react"
import { competitions } from "@/data/competitions"

export function generateStaticParams() {
  return competitions.map((competition) => ({
    slug: competition.id,
  }))
}

export default function CompetitionDetailPage({ params }: { params: { slug: string } }) {
  const competition = competitions.find((c) => c.id === params.slug)

  if (!competition) {
    notFound()
  }

  const relatedCompetitions = competitions
    .filter((c) => c.id !== params.slug && c.category === competition.category)
    .slice(0, 3)

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Image */}
        <section className="relative h-[60vh] w-full">
          <Image src={competition.image || "/placeholder.svg"} alt={competition.title} fill className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/60 to-transparent" />
        </section>

        {/* Content */}
        <section className="py-12 md:py-16">
          <div className="container mx-auto px-4">
            <Link href="/calendar">
              <Button variant="ghost" className="mb-6 gap-2">
                <ArrowLeft className="h-4 w-4" />
                Back to Calendar
              </Button>
            </Link>

            <div className="mx-auto max-w-4xl">
              <div
                className={`mb-4 inline-block rounded-full px-4 py-1 text-sm font-semibold ${
                  competition.status === "upcoming"
                    ? "bg-primary text-primary-foreground"
                    : competition.status === "ongoing"
                      ? "bg-accent text-accent-foreground"
                      : "bg-muted text-muted-foreground"
                }`}
              >
                {competition.status.charAt(0).toUpperCase() + competition.status.slice(1)}
              </div>

              <h1 className="mb-6 font-serif text-4xl font-bold text-foreground md:text-5xl text-balance">
                {competition.title}
              </h1>

              <div className="mb-8 flex flex-wrap gap-6 text-muted-foreground">
                <div className="flex items-center gap-2">
                  <Calendar className="h-5 w-5" />
                  <span>{new Date(competition.date).toLocaleDateString()}</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="h-5 w-5" />
                  <span>{competition.location}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Tag className="h-5 w-5" />
                  <span>{competition.category}</span>
                </div>
              </div>

              <div className="prose prose-invert max-w-none">
                <p className="text-lg leading-relaxed text-foreground">{competition.description}</p>

                <h2 className="mt-8 font-serif text-2xl font-bold text-foreground">Event Details</h2>
                <p className="leading-relaxed text-muted-foreground">
                  This competition showcases the best of Mongolian off-road racing. Participants will navigate through
                  challenging terrain, testing both vehicle capability and driver skill. Registration is open to all
                  licensed competitors who meet the federation's safety requirements.
                </p>

                <h2 className="mt-8 font-serif text-2xl font-bold text-foreground">Registration</h2>
                <p className="leading-relaxed text-muted-foreground">
                  Registration opens 60 days before the event. All participants must be registered members of the
                  Mongolian Off-Road Federation and hold valid competition licenses. Contact us for registration details
                  and requirements.
                </p>
              </div>

              {competition.status === "upcoming" && (
                <div className="mt-8">
                  <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Register Now
                  </Button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* Related Competitions */}
        {relatedCompetitions.length > 0 && (
          <section className="border-t border-border bg-secondary py-12 md:py-16">
            <div className="container mx-auto px-4">
              <h2 className="mb-8 font-serif text-3xl font-bold text-foreground">Similar Events</h2>
              <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {relatedCompetitions.map((comp) => (
                  <Link key={comp.id} href={`/calendar/${comp.id}`}>
                    <Card className="group overflow-hidden border-border transition-all hover:border-primary">
                      <div className="relative aspect-video overflow-hidden">
                        <Image
                          src={comp.image || "/placeholder.svg"}
                          alt={comp.title}
                          fill
                          className="object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-serif text-lg font-semibold text-foreground group-hover:text-primary transition-colors">
                          {comp.title}
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground">{new Date(comp.date).toLocaleDateString()}</p>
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
