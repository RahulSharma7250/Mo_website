import { HeroSection } from "@/components/hero-section"
import { TrendingProducts } from "@/components/trending-products"
import { CategoryHighlights } from "@/components/category-highlights"
import { FeaturedCollection } from "@/components/featured-collection"
import { Newsletter } from "@/components/newsletter"

export default function Home() {
  return (
    <div className="flex flex-col gap-0 pb-0">
      <HeroSection />
      <TrendingProducts />
      <CategoryHighlights />
      <FeaturedCollection />
      <Newsletter />
    </div>
  )
}
