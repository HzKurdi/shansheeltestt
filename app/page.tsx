import HeroSection from './components/home/HeroSection'
import PropertiesList from './components/properties/PropertiesList'
import FeaturedProperties from './components/home/FeaturedProperties'
import ArticlesSection from './components/articles/ArticlesSection'

export default function HomePage() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      
      <div className="py-12">
        {/* Popular Properties Section */}
        <FeaturedProperties 
          tagId={1}
          title="Popular Properties"
          subtitle="Discover our most viewed and highly-rated properties"
          maxItems={4}
        />
      </div>
      
      <div className="py-12">
        {/* Recommended Properties Section */}
        <FeaturedProperties 
          tagId={2}
          title="Recommended Properties"
          subtitle="Handpicked properties we think you'll love"
          maxItems={4}
        />
      </div>
      
      <div className="py-12">
        {/* All Properties Section */}
        <PropertiesList />
      </div>
      
      <div className="py-12">
        {/* Articles Section */}
        <ArticlesSection showFeatured={true} limit={3} />
      </div>
    </div>
  )
}