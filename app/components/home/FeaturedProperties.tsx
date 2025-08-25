'use client'

import { useState, useEffect } from 'react'
import { Property } from '../../types/property'
import { fetchProperties } from '../../lib/api/properties'
import { useLanguage } from '../../contexts/LanguageContext'
import PropertyCard from '../properties/PropertyCard'

interface FeaturedPropertiesProps {
    tagId: number
    title: string
    subtitle: string
    maxItems?: number
}

export default function FeaturedProperties({ tagId, title, subtitle, maxItems = 5 }: FeaturedPropertiesProps) {
    const { locale, t, isRTL } = useLanguage()
    const [properties, setProperties] = useState<Property[]>([])
    const [loading, setLoading] = useState(true)

    // Get translated titles based on tag ID
    const getTranslatedTitle = () => {
        if (tagId === 1) return t.featuredProperties.popular.title
        if (tagId === 2) return t.featuredProperties.recommended.title
        return title
    }

    const getTranslatedSubtitle = () => {
        if (tagId === 1) return t.featuredProperties.popular.subtitle
        if (tagId === 2) return t.featuredProperties.recommended.subtitle
        return subtitle
    }

    useEffect(() => {
        const loadFeaturedProperties = async () => {
            try {
                console.log(`🔄 Loading featured properties for tag ${tagId}...`)
                console.log(`📋 Request params:`, { limit: maxItems, offset: 0, locale, tagIds: [tagId] })
                setLoading(true)
                const response = await fetchProperties({
                    limit: maxItems,
                    offset: 0,
                    locale,
                    tagIds: [tagId]
                })
                console.log(`✅ Featured properties loaded for tag ${tagId}:`, response.properties.length, 'properties')
                console.log(`📊 Properties data:`, response.properties)
                setProperties(response.properties)
            } catch (error) {
                console.error(`❌ Failed to load featured properties for tag ${tagId}:`, error)
                console.error(`❌ Error details:`, {
                    message: error instanceof Error ? error.message : 'Unknown error',
                    stack: error instanceof Error ? error.stack : 'No stack trace'
                })
                
                // Try to load from local fallback data
                try {
                    console.log(`🔄 Trying to load fallback data for tag ${tagId}...`)
                    const fallbackResponse = await fetchProperties({
                        limit: maxItems,
                        offset: 0,
                        locale,
                        tagIds: [tagId]
                    })
                    if (fallbackResponse.properties.length > 0) {
                        console.log(`✅ Fallback data loaded for tag ${tagId}:`, fallbackResponse.properties.length, 'properties')
                        setProperties(fallbackResponse.properties)
                        return
                    }
                } catch (fallbackError) {
                    console.error(`❌ Fallback data also failed for tag ${tagId}:`, fallbackError)
                }
                
                setProperties([])
            } finally {
                setLoading(false)
            }
        }

        loadFeaturedProperties()
    }, [tagId, locale, maxItems])

    if (loading) {
        return (
            <div className={`py-16 bg-gray-900 ${isRTL ? 'rtl' : ''}`}>
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Header Skeleton */}
                    <div className={`text-center mb-12 ${isRTL ? 'rtl' : ''}`}>
                        <div className="h-10 bg-gray-200 rounded-xl w-80 mx-auto mb-4 animate-pulse"></div>
                        <div className="h-5 bg-gray-100 rounded-lg w-64 mx-auto animate-pulse"></div>
                    </div>

                                         {/* Properties Skeleton */}
                     <div className="container mx-auto">
                         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[...Array(maxItems)].map((_, index) => (
                            <div key={index} className="bg-white rounded-2xl shadow-sm overflow-hidden animate-pulse border border-gray-200">
                                <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200"></div>
                                <div className="p-6 space-y-4">
                                    <div className="h-6 bg-gray-200 rounded-lg mb-2 w-3/4"></div>
                                    <div className="flex items-center">
                                        <div className="w-4 h-4 bg-gray-200 rounded-full mr-2"></div>
                                        <div className="h-3 bg-gray-200 rounded-lg w-1/2"></div>
                                    </div>
                                    <div className="space-y-2">
                                        <div className="h-3 bg-gray-100 rounded-lg"></div>
                                        <div className="h-3 bg-gray-100 rounded-lg w-5/6"></div>
                                    </div>
                                    <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                                        <div className="h-5 bg-gray-200 rounded-lg w-20"></div>
                                        <div className="h-10 bg-gray-200 rounded-lg w-24"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                         </div>
                     </div>
                </div>
            </div>
        )
    }

    if (properties.length === 0) {
        return null // Don't show empty sections
    }

    return (
        <div className={`py-16 bg-gray-900 ${isRTL ? 'rtl' : ''}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Enhanced Header Section */}
                <div className={`text-center mb-12 ${isRTL ? 'rtl' : ''}`}>
                    <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-2xl mb-6 shadow-lg">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.562.562 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" />
                        </svg>
                    </div>

                    <h2 className={`text-3xl sm:text-4xl font-bold text-white mb-4 ${isRTL ? 'font-arabic' : 'font-brand'}`}>
                        {getTranslatedTitle()}
                    </h2>

                    <p className={`text-lg text-gray-200 mb-8 max-w-2xl mx-auto ${isRTL ? 'font-arabic' : 'font-english'}`}>
                        {getTranslatedSubtitle()}
                    </p>
                </div>

                                 {/* Properties Grid - Always 4 items per row for featured sections */}
                 <div className="container mx-auto">
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {properties.map((property, index) => (
                        <div
                            key={property.id}
                            className="group"
                            style={{
                                animationDelay: `${index * 100}ms`,
                                animation: 'fadeInUp 0.6s ease-out forwards'
                            }}
                        >
                            <PropertyCard 
                                property={property} 
                                viewMode="grid"
                            />
                        </div>
                    ))}
                     </div>
                 </div>

                {/* View All Button */}
                <div className={`text-center mt-12 ${isRTL ? 'rtl' : ''}`}>
                    <button className="inline-flex items-center px-8 py-4 bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105">
                        <span className={isRTL ? 'font-arabic' : 'font-brand'}>
                            {t.featuredProperties.viewAll}
                        </span>
                        <svg className={`w-5 h-5 ${isRTL ? 'mr-3 group-hover:translate-x-1' : 'ml-3 group-hover:-translate-x-1'} transition-transform duration-200`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    )
}
