import { useEffect, useState } from 'react'
import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import HeroSection from '../components/home/HeroSection'
import CategoryStoryCircles from '../components/home/CategoryStoryCircles'
import MarqueeTicker from '../components/home/MarqueeTicker'
import FeaturedCollectionSection from '../components/home/FeaturedCollectionSection'
import FreshEssentialsSection from '../components/home/FreshEssentialsSection'
import EditorialBannerSection from '../components/home/EditorialBannerSection'
import CommunityUGCSection from '../components/home/CommunityUGCSection'
import FeatureBadgesSection from '../components/home/FeatureBadgesSection'
import TestimonialsSection from '../components/home/TestimonialsSection'
import NewsletterSection from '../components/home/NewsletterSection'
import ScrollReveal from '../components/ui/ScrollReveal'
import { fetchProducts } from '../data/products'

export default function HomePage() {
  const [featuredProducts, setFeaturedProducts] = useState([])

  useEffect(() => {
    let isMounted = true
    async function loadFeatured() {
      const products = await fetchProducts()
      if (isMounted) {
        setFeaturedProducts(products.slice(0, 4))
      }
    }
    loadFeatured()
    return () => {
      isMounted = false
    }
  }, [])

  return (
    <>
      <Header />
      <HeroSection />

      <ScrollReveal variant="fade" delay={100}>
        <CategoryStoryCircles />
      </ScrollReveal>

      <MarqueeTicker />

      <ScrollReveal variant="slide-up">
        <FeaturedCollectionSection />
      </ScrollReveal>

      <ScrollReveal variant="slide-up">
        <FreshEssentialsSection products={featuredProducts} />
      </ScrollReveal>

      <ScrollReveal variant="zoom-in">
        <EditorialBannerSection />
      </ScrollReveal>

      <ScrollReveal variant="slide-up">
        <CommunityUGCSection />
      </ScrollReveal>

      <ScrollReveal variant="fade">
        <FeatureBadgesSection />
      </ScrollReveal>

      <ScrollReveal variant="slide-up">
        <TestimonialsSection />
      </ScrollReveal>

      <ScrollReveal variant="fade">
        <NewsletterSection />
      </ScrollReveal>

      <Footer />
    </>
  )
}
