import { Navigation } from "@/components/navigation"
import { HomeHero } from "@/components/home-hero"
import { FeaturesSection } from "@/components/features-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { CTASection } from "@/components/cta-section"
import { HomeFooter } from "@/components/home-footer"
import { PaperTexture } from "@/components/paper-texture"

export default function Home() {
  return (
    <PaperTexture className="min-h-screen bg-[#FFFEF8]" intensity={0.025}>
      <main>
        <Navigation />
        <HomeHero />
        <FeaturesSection />
        <HowItWorksSection />
        <TestimonialsSection />
        <CTASection />
        <HomeFooter />
      </main>
    </PaperTexture>
  )
}
