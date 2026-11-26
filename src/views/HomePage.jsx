import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import BottomNav from '@/components/layout/BottomNav'
import BackToTop from '@/components/ui/BackToTop'
import CookieBanner from '@/components/ui/CookieBanner'
import HeroSection from '@/components/home/HeroSection'
import CategoryStoryCircles from '@/components/home/CategoryStoryCircles'
import MarqueeTicker from '@/components/home/MarqueeTicker'
import FeaturedCollectionSection from '@/components/home/FeaturedCollectionSection'
import FreshEssentialsSection from '@/components/home/FreshEssentialsSection'
import EditorialBannerSection from '@/components/home/EditorialBannerSection'
import CommunityUGCSection from '@/components/home/CommunityUGCSection'
import FeatureBadgesSection from '@/components/home/FeatureBadgesSection'
import TestimonialsSection from '@/components/home/TestimonialsSection'
import NewsletterSection from '@/components/home/NewsletterSection'
import { products } from '@/data/products'

export default function HomePage() {
  const featuredProducts = products.slice(0, 4)

  return (
    <div className="min-h-screen flex flex-col w-full max-w-full overflow-x-clip pb-14 sm:pb-0">
      <Header />
      <main className="flex-1 w-full">
        <HeroSection />

        <CategoryStoryCircles />

        <MarqueeTicker />

        <FeaturedCollectionSection />

        <FreshEssentialsSection products={featuredProducts} />

        <EditorialBannerSection />

        <CommunityUGCSection />

        <FeatureBadgesSection />

        <TestimonialsSection />

        <NewsletterSection />
      </main>

      <Footer />
      <CookieBanner />
      <BackToTop />
      <BottomNav />
    </div>
  )
}
