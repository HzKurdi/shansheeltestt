'use client'

import { Article } from '../../types/article'
import { useLanguage } from '../../contexts/LanguageContext'
import ArticleCard from './ArticleCard'

interface ArticlesSectionProps {
    title?: string
    showFeatured?: boolean
    limit?: number
}

// Sample articles data (will be replaced with API call later)
const sampleArticles: Article[] = [
    {
        id: 1,
        slug: 'baghdad-real-estate-boom-2025',
        title: 'Baghdad Real Estate Market Shows Strong Growth in 2025',
        excerpt: 'The capital city witnesses unprecedented development in residential and commercial properties, with new construction projects launching across prime locations.',
        content: `Baghdad's real estate market is experiencing remarkable growth in 2025, driven by economic stability and increased foreign investment. The city has seen a surge in new residential developments, particularly in areas like Karrada, Jadiriyah, and Al-Mansour.

Key factors contributing to this growth include improved security conditions, government infrastructure investments, and a growing middle class seeking modern housing options. Property values have increased by an average of 15-20% compared to the previous year.

New residential complexes are incorporating modern amenities such as swimming pools, fitness centers, and 24/7 security services. Commercial real estate is also thriving, with new shopping centers and office buildings under construction.

The government's support for foreign investment in real estate has attracted developers from neighboring countries, bringing international standards to local construction projects.

Real estate experts predict this trend will continue throughout 2025, making it an ideal time for both investors and homebuyers to enter the market.`,
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
        author: 'Ahmed Al-Rashid',
        publishedAt: '2025-01-15',
        readTime: 5,
        category: 'Market Analysis',
        tags: ['Baghdad', 'Real Estate', 'Investment', 'Growth'],
        featured: true
    },
    {
        id: 2,
        slug: 'smart-homes-iraq-future',
        title: 'Smart Home Technology Revolutionizes Iraqi Real Estate',
        excerpt: 'Modern Iraqi homes are increasingly adopting smart technology, from automated lighting to security systems, transforming the traditional housing experience.',
        content: `Smart home technology is rapidly gaining popularity across Iraq, with homeowners and developers embracing automation and connectivity solutions. This technological revolution is changing how people interact with their living spaces.

Popular smart home features include automated lighting systems, smart security cameras, climate control, and voice-activated assistants. These technologies not only enhance convenience but also improve energy efficiency and security.

Local real estate developers are now incorporating smart home features as standard amenities in new projects. Properties equipped with smart technology command premium prices and attract tech-savvy buyers.

The integration of smart home technology is particularly prominent in upscale neighborhoods of Baghdad, Erbil, and Basra. Developers report that properties with smart features sell 30% faster than traditional homes.

Security remains a top priority for Iraqi homeowners, making smart security systems one of the most requested features. Advanced surveillance systems, smart locks, and motion sensors provide peace of mind for residents.

As internet infrastructure continues to improve across Iraq, the adoption of smart home technology is expected to accelerate, making it a standard feature in modern Iraqi homes.`,
        image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
        author: 'Layla Hassan',
        publishedAt: '2025-01-10',
        readTime: 4,
        category: 'Technology',
        tags: ['Smart Homes', 'Technology', 'Innovation', 'Security'],
        featured: false
    },
    {
        id: 3,
        slug: 'kurdistan-region-property-investment',
        title: 'Kurdistan Region Emerges as Prime Investment Destination',
        excerpt: 'The Kurdistan Region of Iraq attracts international investors with its stable environment and growing economy, leading to significant real estate development.',
        content: `The Kurdistan Region of Iraq has become a magnet for international real estate investment, thanks to its political stability, economic growth, and strategic location. Cities like Erbil, Sulaymaniyah, and Dohuk are experiencing unprecedented development.

International investors are particularly attracted to the region's business-friendly environment and modern infrastructure. The presence of international companies and organizations has created demand for high-quality residential and commercial properties.

Erbil, the region's capital, has seen the construction of several luxury residential compounds and modern office complexes. The city's skyline is rapidly changing with new high-rise buildings and shopping centers.

The Kurdistan Regional Government has implemented investor-friendly policies, including streamlined approval processes for construction projects and incentives for foreign investors. These measures have resulted in a 40% increase in real estate investment compared to previous years.

Tourism development in the region has also contributed to real estate growth, with new hotels and resort projects underway. The natural beauty of Kurdistan, combined with improved security, makes it an attractive destination for both business and leisure travelers.

Real estate prices in prime locations have increased significantly, but the region still offers competitive prices compared to other Middle Eastern markets, making it an attractive investment opportunity.`,
        image: 'https://images.unsplash.com/photo-1570939274717-7eda259b50ed?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
        author: 'Sherwan Khalil',
        publishedAt: '2025-01-08',
        readTime: 6,
        category: 'Investment',
        tags: ['Kurdistan', 'Investment', 'Development', 'International'],
        featured: true
    },
    {
        id: 4,
        slug: 'sustainable-construction-iraq',
        title: 'Green Building Practices Gain Momentum in Iraqi Construction',
        excerpt: 'Environmental consciousness drives Iraqi developers to adopt sustainable construction methods, focusing on energy efficiency and eco-friendly materials.',
        content: `Sustainable construction practices are gaining significant traction in Iraq as developers and homeowners become more environmentally conscious. The shift towards green building represents a major transformation in the country's construction industry.

Solar energy systems are becoming increasingly popular in residential projects, with many new developments incorporating rooftop solar panels as standard features. This not only reduces electricity costs but also addresses the country's power supply challenges.

Water conservation technologies, including rainwater harvesting systems and efficient irrigation methods, are being integrated into new developments. These systems are particularly valuable given Iraq's water scarcity challenges.

Local architects and engineers are embracing sustainable design principles, creating buildings that maximize natural light and ventilation while minimizing energy consumption. Traditional Iraqi architectural elements are being combined with modern green technologies.

The use of locally sourced, eco-friendly building materials is on the rise. Developers are exploring alternatives to traditional concrete and steel, including recycled materials and sustainable composites.

Government initiatives supporting green construction have accelerated this trend. Tax incentives and fast-track approvals for environmentally friendly projects encourage developers to adopt sustainable practices.

As climate change concerns grow globally, Iraqi developers recognize that sustainable construction is not just an environmental imperative but also a competitive advantage in attracting environmentally conscious buyers.`,
        image: 'https://images.unsplash.com/photo-1581094794329-c8112a89af12?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
        author: 'Noor Al-Zahra',
        publishedAt: '2025-01-05',
        readTime: 7,
        category: 'Sustainability',
        tags: ['Green Building', 'Sustainability', 'Environment', 'Innovation'],
        featured: false
    },
    {
        id: 5,
        slug: 'basra-waterfront-development',
        title: 'Basra Waterfront Project Set to Transform Southern Iraq',
        excerpt: 'A massive waterfront development project in Basra promises to create a new economic hub in southern Iraq, featuring residential, commercial, and recreational facilities.',
        content: `The ambitious Basra Waterfront Development Project is set to transform the landscape of southern Iraq, creating a modern urban center along the Shatt al-Arab waterway. This mega-project represents one of the largest real estate developments in the region's history.

The project encompasses residential towers, luxury hotels, shopping centers, and recreational facilities spread across 500 hectares of prime waterfront land. International architects and urban planners have been involved in creating a master plan that respects local culture while embracing modern design.

Phase one of the development includes the construction of 2,000 residential units ranging from affordable apartments to luxury penthouses. These units feature panoramic views of the waterway and incorporate the latest in smart home technology.

A major component of the project is the creation of a new business district designed to attract international companies and financial institutions. Modern office towers will provide Grade A office space with state-of-the-art facilities and technology infrastructure.

The development also includes extensive recreational facilities, including waterfront promenades, parks, marinas, and cultural centers. These amenities are designed to enhance the quality of life for residents and attract tourists to the region.

Environmental sustainability is a key focus of the project, with green building standards, renewable energy systems, and water management technologies integrated throughout the development.

The project is expected to create thousands of jobs during construction and operation phases, providing a significant boost to the local economy. Upon completion, it will position Basra as a major economic center in the Middle East.`,
        image: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
        author: 'Hassan Al-Basri',
        publishedAt: '2025-01-03',
        readTime: 8,
        category: 'Development',
        tags: ['Basra', 'Waterfront', 'Development', 'Mega Project'],
        featured: true
    },
    {
        id: 6,
        slug: 'first-time-homebuyer-guide-iraq',
        title: 'Complete Guide for First-Time Home Buyers in Iraq',
        excerpt: 'Essential tips and insights for first-time property buyers navigating the Iraqi real estate market, from financing options to legal considerations.',
        content: `Purchasing your first home in Iraq can be an exciting yet challenging experience. This comprehensive guide provides essential information for first-time buyers to navigate the property market successfully.

Understanding the legal framework is crucial for property purchases in Iraq. Foreign buyers should be aware of ownership restrictions and legal requirements. It's advisable to work with qualified lawyers who specialize in real estate transactions.

Financing options have expanded significantly in recent years. Local banks now offer competitive mortgage products with flexible terms. Government-backed loan programs are also available for qualifying buyers, particularly for young professionals and families.

Location selection is critical for both lifestyle and investment purposes. Factors to consider include proximity to work, schools, healthcare facilities, and transportation links. Emerging neighborhoods often offer better value for money compared to established prime areas.

Property inspection is essential before making a purchase decision. Engage qualified engineers and architects to assess the structural integrity, electrical systems, and plumbing. This can prevent costly repairs and ensure safety.

The negotiation process in Iraq often involves multiple rounds of discussions. Patience and cultural understanding are important. Working with experienced local real estate agents can provide valuable insights and facilitate negotiations.

Documentation and registration processes require careful attention to detail. Ensure all property documents are authentic and properly registered with relevant authorities. Title verification is particularly important to avoid future disputes.

Budget planning should include not just the purchase price but also additional costs such as registration fees, legal fees, and renovation expenses. Setting aside 10-15% of the purchase price for additional costs is recommended.`,
        image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80',
        author: 'Sara Abdullah',
        publishedAt: '2025-01-01',
        readTime: 10,
        category: 'Buying Guide',
        tags: ['First Time Buyer', 'Guide', 'Tips', 'Financing'],
        featured: false
    }
]

export default function ArticlesSection({
    title = 'Latest Real Estate News & Insights',
    showFeatured = false,
    limit = 6
}: ArticlesSectionProps) {
    const { isRTL } = useLanguage()

    // Filter and limit articles
    const articlesToShow = showFeatured
        ? sampleArticles.filter(article => article.featured).slice(0, limit)
        : sampleArticles.slice(0, limit)

    return (
        <section className="py-16 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Section Header */}
                <div className={`text-center mb-12 ${isRTL ? 'text-right' : 'text-left'}`}>
                    <h2 className="text-4xl font-bold text-gray-900 mb-4">
                        {isRTL ? 'أحدث الأخبار والرؤى العقارية' : title}
                    </h2>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                        {isRTL
                            ? 'ابق على اطلاع بأحدث التطورات في السوق العقاري العراقي والمشاريع الجديدة والنصائح الاستثمارية'
                            : 'Stay informed about the latest developments in Iraqi real estate market, new projects, and investment insights'
                        }
                    </p>
                </div>

                {/* Articles Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {articlesToShow.map((article) => (
                        <ArticleCard key={article.id} article={article} />
                    ))}
                </div>

                {/* View All Articles Button */}
                <div className="text-center mt-12">
                    <button className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200">
                        {isRTL ? 'عرض جميع المقالات' : 'View All Articles'}
                    </button>
                </div>
            </div>
        </section>
    )
}