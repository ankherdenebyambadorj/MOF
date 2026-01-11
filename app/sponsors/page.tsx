import Image from "next/image"
import Link from "next/link"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Mail } from "lucide-react"
import { sponsors } from "@/data/sponsors"

export default function SponsorsPage() {
  const platinumSponsors = sponsors.filter((s) => s.tier === "platinum")
  const goldSponsors = sponsors.filter((s) => s.tier === "gold")
  const silverSponsors = sponsors.filter((s) => s.tier === "silver")

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="border-b border-border bg-secondary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h1 className="font-serif text-4xl font-bold text-foreground md:text-6xl text-balance">Our Sponsors</h1>
            <p className="mt-4 text-lg text-muted-foreground md:text-xl">
              Partnering with the best to deliver exceptional racing events
            </p>
          </div>
        </section>

        {/* Platinum Sponsors */}
        {platinumSponsors.length > 0 && (
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <div className="mb-8 text-center">
                <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">Platinum Partners</h2>
                <p className="mt-2 text-muted-foreground">Our premier sponsors</p>
              </div>
              <div className="grid gap-8 md:grid-cols-2">
                {platinumSponsors.map((sponsor) => (
                  <a
                    key={sponsor.id}
                    href={sponsor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Card className="group h-full border-border bg-card transition-all hover:border-primary hover:shadow-lg">
                      <CardContent className="flex h-64 items-center justify-center p-12">
                        <div className="relative h-full w-full">
                          <Image
                            src={sponsor.logo || "/placeholder.svg"}
                            alt={sponsor.name}
                            fill
                            className="object-contain opacity-80 transition-opacity group-hover:opacity-100"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Gold Sponsors */}
        {goldSponsors.length > 0 && (
          <section className="border-t border-border bg-secondary py-16 md:py-24">
            <div className="container mx-auto px-4">
              <div className="mb-8 text-center">
                <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">Gold Partners</h2>
                <p className="mt-2 text-muted-foreground">Supporting our vision</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {goldSponsors.map((sponsor) => (
                  <a
                    key={sponsor.id}
                    href={sponsor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Card className="group h-full border-border bg-card transition-all hover:border-primary">
                      <CardContent className="flex h-48 items-center justify-center p-8">
                        <div className="relative h-full w-full">
                          <Image
                            src={sponsor.logo || "/placeholder.svg"}
                            alt={sponsor.name}
                            fill
                            className="object-contain opacity-80 transition-opacity group-hover:opacity-100"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Silver Sponsors */}
        {silverSponsors.length > 0 && (
          <section className="py-16 md:py-24">
            <div className="container mx-auto px-4">
              <div className="mb-8 text-center">
                <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">Silver Partners</h2>
                <p className="mt-2 text-muted-foreground">Valued contributors</p>
              </div>
              <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                {silverSponsors.map((sponsor) => (
                  <a
                    key={sponsor.id}
                    href={sponsor.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block"
                  >
                    <Card className="group h-full border-border bg-card transition-all hover:border-primary">
                      <CardContent className="flex h-32 items-center justify-center p-6">
                        <div className="relative h-full w-full">
                          <Image
                            src={sponsor.logo || "/placeholder.svg"}
                            alt={sponsor.name}
                            fill
                            className="object-contain opacity-80 transition-opacity group-hover:opacity-100"
                          />
                        </div>
                      </CardContent>
                    </Card>
                  </a>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA Section */}
        <section className="border-t border-border bg-secondary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <Card className="mx-auto max-w-2xl border-primary bg-card">
              <CardContent className="p-12 text-center">
                <h2 className="mb-4 font-serif text-3xl font-bold text-foreground">Become a Sponsor</h2>
                <p className="mb-8 text-lg text-muted-foreground">
                  Join us in supporting Mongolia's premier off-road racing events. Partner with MOF to reach engaged
                  audiences and support motorsport excellence.
                </p>
                <Link href="/contact">
                  <Button size="lg" className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                    <Mail className="h-5 w-5" />
                    Contact Us About Sponsorship
                  </Button>
                </Link>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
