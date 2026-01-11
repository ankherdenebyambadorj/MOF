import Image from "next/image"
import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Target, Eye, Award, Users } from "lucide-react"

export default function AboutPage() {
  const timeline = [
    { year: "2010", event: "MOF Founded", description: "Establishment of the federation" },
    { year: "2012", event: "First National Championship", description: "Inaugural competition series launched" },
    { year: "2015", event: "International Recognition", description: "Partnership with global motorsport bodies" },
    { year: "2018", event: "Expansion", description: "Regional competitions across Mongolia" },
    { year: "2022", event: "Modern Era", description: "New facilities and enhanced safety standards" },
  ]

  const team = [
    {
      name: "Batmunkh Erdene",
      role: "President",
      image: "/mongolian-official-portrait-male.jpg",
    },
    {
      name: "Oyungerel Tsetseg",
      role: "Competition Director",
      image: "/mongolian-official-portrait-female.jpg",
    },
    {
      name: "Ganbaatar Bold",
      role: "Safety Officer",
      image: "/mongolian-official-portrait-male-2.jpg",
    },
    {
      name: "Enkhjargal Purev",
      role: "Media Relations",
      image: "/mongolian-official-portrait-female-2.jpg",
    },
  ]

  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="relative h-[50vh] w-full">
          <Image
            src="/off-road-vehicles-racing-through-gobi-desert-lands.jpg"
            alt="About MOF"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background/30" />
          <div className="absolute inset-0 flex items-center">
            <div className="container mx-auto px-4">
              <h1 className="font-serif text-4xl font-bold text-foreground md:text-6xl text-balance">
                About the Federation
              </h1>
            </div>
          </div>
        </section>

        {/* Story Section */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="mx-auto max-w-4xl space-y-6 text-center">
              <h2 className="font-serif text-3xl font-bold text-foreground md:text-4xl">Our Story</h2>
              <p className="text-lg leading-relaxed text-muted-foreground">
                The Mongolian Off-Road Federation was established to promote and develop off-road motorsports across our
                nation's diverse and challenging landscapes. From the vast Gobi Desert to the rugged mountain ranges,
                Mongolia offers some of the world's most spectacular terrain for off-road racing.
              </p>
              <p className="text-lg leading-relaxed text-muted-foreground">
                Since our founding, we have been committed to organizing world-class competitions while prioritizing
                safety, sportsmanship, and the development of racing talent at all levels. We serve as the official
                governing body for off-road motorsports in Mongolia, working with international partners to bring
                exciting events to our community.
              </p>
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="border-y border-border bg-secondary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="grid gap-8 md:grid-cols-2 lg:gap-12">
              <Card className="border-border bg-card">
                <CardContent className="p-8">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                    <Target className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="mb-4 font-serif text-2xl font-bold text-foreground">Our Mission</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    To promote and develop off-road motorsports in Mongolia by organizing premier racing events,
                    ensuring participant safety, and fostering a community of passionate racers and enthusiasts.
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border bg-card">
                <CardContent className="p-8">
                  <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary">
                    <Eye className="h-6 w-6 text-primary-foreground" />
                  </div>
                  <h3 className="mb-4 font-serif text-2xl font-bold text-foreground">Our Vision</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    To establish Mongolia as a premier destination for off-road racing, recognized internationally for
                    our challenging terrain, exceptional events, and commitment to excellence in motorsport.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* Timeline */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">Our Journey</h2>
            <div className="mx-auto max-w-4xl">
              <div className="relative space-y-8">
                {/* Timeline line */}
                <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-border md:left-1/2" />

                {timeline.map((item, index) => (
                  <div key={index} className="relative flex items-center gap-8 md:gap-12">
                    {/* Timeline dot */}
                    <div className="absolute left-8 flex h-4 w-4 -translate-x-1/2 items-center justify-center rounded-full bg-primary md:left-1/2">
                      <div className="h-2 w-2 rounded-full bg-primary-foreground" />
                    </div>

                    {/* Content */}
                    <div
                      className={`ml-16 flex-1 md:ml-0 ${index % 2 === 0 ? "md:pr-[calc(50%+2rem)] md:text-right" : "md:pl-[calc(50%+2rem)]"}`}
                    >
                      <Card className="border-border bg-card transition-all hover:border-primary">
                        <CardContent className="p-6">
                          <div className="mb-2 text-sm font-semibold text-primary">{item.year}</div>
                          <h3 className="mb-2 font-serif text-xl font-bold text-foreground">{item.event}</h3>
                          <p className="text-sm text-muted-foreground">{item.description}</p>
                        </CardContent>
                      </Card>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Team Section */}
        <section className="border-t border-border bg-secondary py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">
              Leadership Team
            </h2>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
              {team.map((member, index) => (
                <Card key={index} className="border-border bg-card transition-all hover:border-primary">
                  <div className="relative aspect-square overflow-hidden rounded-t-lg">
                    <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                  </div>
                  <CardContent className="p-6 text-center">
                    <h3 className="mb-1 font-serif text-lg font-semibold text-foreground">{member.name}</h3>
                    <p className="text-sm text-muted-foreground">{member.role}</p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 md:py-24">
          <div className="container mx-auto px-4">
            <h2 className="mb-12 text-center font-serif text-3xl font-bold text-foreground md:text-4xl">Our Values</h2>
            <div className="grid gap-8 md:grid-cols-3">
              <Card className="border-border bg-card text-center">
                <CardContent className="p-8">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Award className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-3 font-serif text-xl font-bold text-foreground">Excellence</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Committed to the highest standards in competition organization and safety
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border bg-card text-center">
                <CardContent className="p-8">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Users className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-3 font-serif text-xl font-bold text-foreground">Community</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Building a strong, supportive community of racers and enthusiasts
                  </p>
                </CardContent>
              </Card>

              <Card className="border-border bg-card text-center">
                <CardContent className="p-8">
                  <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-primary/10">
                    <Target className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="mb-3 font-serif text-xl font-bold text-foreground">Innovation</h3>
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    Continuously improving our events and pushing the boundaries of the sport
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
