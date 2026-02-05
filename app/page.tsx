import { HeroSection } from "@/components/hero-section"
import { HelpSection } from "@/components/help-section"
import { WhyItWorksSection } from "@/components/why-it-works-section"
import { ComparisonSection } from "@/components/comparison-section"
import { HowItWorksSection } from "@/components/how-it-works-section"
import { TrustSection } from "@/components/trust-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <HeroSection />
      <HelpSection />
      <WhyItWorksSection />
      <ComparisonSection />
      <HowItWorksSection />
      <TrustSection />
      <Footer />
    </main>
  )
}
