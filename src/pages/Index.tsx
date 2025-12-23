import { Hero } from '@/components/Hero'
import { ProductsSection } from '@/components/ProductsSection'
import { TargetAudience } from '@/components/TargetAudience'
import { ValueProposition } from '@/components/ValueProposition'
import { SocialProofStats } from '@/components/SocialProofStats'
import { HowItWorks } from '@/components/HowItWorks'
import { Gallery } from '@/components/Gallery'
import { Testimonials } from '@/components/Testimonials'
import { CombosAndConditions } from '@/components/CombosAndConditions'
import { FAQ } from '@/components/FAQ'
import { ContactSection } from '@/components/ContactSection'
import { useSEO } from '@/hooks/use-seo'

const Index = () => {
  // Apply SEO meta tags dynamically
  useSEO()

  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <ProductsSection />
      <TargetAudience />
      <ValueProposition />
      <SocialProofStats />
      <HowItWorks />
      <Gallery />
      <Testimonials />
      <CombosAndConditions />
      <FAQ />
      <ContactSection />
    </div>
  )
}

export default Index
