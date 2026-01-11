import { Navbar } from "@/components/layout/navbar"
import { Footer } from "@/components/layout/footer"
import { HeroCarousel } from "@/components/home/hero-carousel"
import { AboutPreview } from "@/components/home/about-preview"
import { CalendarPreview } from "@/components/home/calendar-preview"
import { PostsPreview } from "@/components/home/posts-preview"
import { SponsorCarousel } from "@/components/home/sponsor-carousel"
import { trailers } from "@/data/trailers"

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <main>
        <HeroCarousel trailers={trailers} />
        <SponsorCarousel />
        <CalendarPreview />
        <AboutPreview />
        <PostsPreview />
      </main>
      <Footer />
    </div>
  )
}
