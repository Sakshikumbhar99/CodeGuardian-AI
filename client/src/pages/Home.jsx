
import LandingNavbar from '../components/LandingNavbar'
import HeroSection from '../components/HeroSection'
import FeaturesSection from '../components/FeaturesSection'
import CodeReviewPreview from '../components/CodeReviewPreview'
import HowItWorksSection from '../components/HowItWorksSection'
import CTASection from '../components/CTASection'
import Footer from '../components/Footer'

function Home() {
  return (
    <div className="min-h-screen bg-slate-950">
      <LandingNavbar />

      <main>
        <HeroSection />
        <FeaturesSection />
        <CodeReviewPreview />
        <HowItWorksSection />
        <CTASection />
      </main>

      <Footer />
    </div>
  )
}

export default Home
