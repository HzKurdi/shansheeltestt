'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Property } from '../../types/property'
import { getPropertyImageUrl } from '../../lib/api/properties'
import { useCommonFields } from '../../hooks/useCommonFields'
import { useLanguage } from '../../contexts/LanguageContext'

interface PropertyCardProps {
    property: Property
    viewMode?: 'grid' | 'masonry'
}

export default function PropertyCard({ property, viewMode = 'grid' }: PropertyCardProps) {
    const router = useRouter()
    const { getFieldName } = useCommonFields()
    const { isRTL } = useLanguage()
    const [isNavigating, setIsNavigating] = useState(false)

    const firstImage = property.images[0]
    const imageUrl = firstImage ? getPropertyImageUrl(firstImage.checksum) : '/next.svg'

    const cityName = getFieldName(property.city_id, 'city')
    const provinceName = getFieldName(property.province_id, 'province')
    const propertyTypeName = getFieldName(property.property_type_id, 'propertytype')
    const currencyName = getFieldName(property.currency_id, 'currency')

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat(isRTL ? 'ar-IQ' : 'en-US').format(price)
    }

    const handleClick = async () => {
        if (isNavigating) return
        
        setIsNavigating(true)
        try {
            await router.push(`/property/${property.id}`)
        } catch (error) {
            console.error('Navigation error:', error)
            setIsNavigating(false)
        }
    }

    // Different layouts for different view modes
    const isMasonry = viewMode === 'masonry'
    
    // Card container classes based on view mode
    const cardClasses = isMasonry 
        ? 'bg-white rounded-2xl shadow-lg hover:shadow-xl border border-gray-100 hover:border-green-200 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer overflow-hidden group'
        : 'bg-white rounded-2xl shadow-md hover:shadow-lg border border-gray-100 hover:border-green-200 transition-all duration-300 transform hover:-translate-y-1 cursor-pointer overflow-hidden group'

    const imageClasses = isMasonry
        ? 'w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300'
        : 'w-full h-56 object-cover group-hover:scale-105 transition-transform duration-300'

    const contentClasses = isMasonry
        ? 'p-4 flex flex-col h-full'
        : 'p-4 flex flex-col h-full'

    const descriptionClasses = isMasonry
        ? "text-gray-600 text-sm line-clamp-3 min-h-[3.75rem] leading-relaxed"
        : "text-gray-600 text-sm line-clamp-3 flex-1 leading-relaxed"

    return (
        <div className={`${cardClasses} ${isRTL ? 'text-right' : 'text-left'} ${isNavigating ? 'opacity-75 pointer-events-none' : ''}`} onClick={handleClick}>
            {isNavigating && (
                <div className="absolute inset-0 bg-white/80 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="flex flex-col items-center space-y-2">
                        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-green-600"></div>
                        <span className="text-sm text-gray-600 font-medium">{isRTL ? 'جاري التحميل...' : 'Loading...'}</span>
                    </div>
                </div>
            )}
            
            {/* Image Section */}
            <div className="relative overflow-hidden">
                <img 
                    src={imageUrl} 
                    alt={property.title}
                    className={imageClasses}
                    onError={(e) => {
                        const target = e.target as HTMLImageElement
                        target.src = '/placeholder-property.jpg'
                    }}
                />
                
                {/* Offer Type Badge (Rent/Sell) */}
                <div className="absolute top-3 right-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-xs px-3 py-1.5 rounded-full font-semibold shadow-lg">
                    {property.offer_type_id === 1 
                        ? (isRTL ? 'بيع' : 'FOR SALE')
                        : (isRTL ? 'ايجار' : 'FOR RENT')
                    }
                </div>
            </div>

            {/* Content Section */}
            <div className={`${contentClasses} p-4`}>
                {/* Title */}
                <h3 className={`font-semibold text-gray-900 mb-2 line-clamp-2 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {property.title}
                </h3>
                
                {/* Location */}
                <div className={`flex items-center text-sm text-gray-600 mb-3 ${isRTL ? 'justify-end' : 'justify-start'}`}>
                    <svg className="w-4 h-4 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                    <span className="line-clamp-1">{cityName}, {provinceName}</span>
                </div>
                
                {/* Description - Single line with ellipsis */}
                <p className={`text-sm text-gray-600 mb-4 line-clamp-1 ${isRTL ? 'text-right' : 'text-left'}`}>
                    {property.description}
                </p>
                
                {/* Price - Smaller and more elegant */}
                <div className={`flex items-center justify-between mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className="flex items-center space-x-2">
                        <span className="text-lg font-bold text-green-600">{formatPrice(property.price)}</span>
                        {property.negotiable && (
                            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full font-medium">
                                {isRTL ? 'قابل للتفاوض' : 'Negotiable'}
                            </span>
                        )}
                    </div>
                </div>
                
                {/* Property Details Grid */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                    <div className={`text-center ${isRTL ? 'text-right' : 'text-left'}`}>
                        <div className="text-lg font-semibold text-gray-900">{property.bedrooms || 0}</div>
                        <div className="text-xs text-gray-500">{isRTL ? 'غرف' : 'Bedrooms'}</div>
                    </div>
                    <div className={`text-center ${isRTL ? 'text-right' : 'text-left'}`}>
                        <div className="text-lg font-semibold text-gray-900">{property.bathrooms || 0}</div>
                        <div className="text-xs text-gray-500">{isRTL ? 'حمامات' : 'Bathrooms'}</div>
                    </div>
                    <div className={`text-center ${isRTL ? 'text-right' : 'text-left'}`}>
                        <div className="text-lg font-semibold text-gray-900">{property.area || 0}</div>
                        <div className="text-xs text-gray-500">{isRTL ? 'م²' : 'm²'}</div>
                    </div>
                </div>
                
                {/* Badges */}
                <div className={`flex flex-wrap gap-2 mb-4 ${isRTL ? 'justify-end' : 'justify-start'}`}>
                    {property.category_id && (
                        <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full font-medium">
                            {getFieldName(Number(property.category_id), 'category')}
                        </span>
                    )}
                    {property.style_id && (
                        <span className="text-xs bg-purple-100 text-purple-700 px-2 py-1 rounded-full font-medium">
                            {getFieldName(Number(property.style_id), 'style')}
                        </span>
                    )}
                    {property.property_type_id && (
                        <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full font-medium">
                            {getFieldName(Number(property.property_type_id), 'types')}
                        </span>
                    )}
                </div>
                
                {/* View Details Button */}
                <button 
                    onClick={(e) => { e.stopPropagation(); handleClick(); }} 
                    disabled={isNavigating} 
                    className={`w-full px-4 py-2.5 bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white text-sm font-semibold rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-[1.02] ${isNavigating ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    {isNavigating ? (isRTL ? 'جاري التحميل...' : 'Loading...') : (isRTL ? 'عرض التفاصيل' : 'View Details')}
                </button>
            </div>
        </div>
    )
}