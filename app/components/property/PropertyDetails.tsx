'use client'

import { useState, useEffect } from 'react'
import { Property } from '../../types/property'
import { fetchPropertyById } from '../../lib/api/properties'
import { useLanguage } from '../../contexts/LanguageContext'
import PropertyGallery from './PropertyGallery'
import PropertyInfo from './PropertyInfo'
import PropertyMap from './PropertyMap'
import SharePropertyDialog from './SharePropertyDialog'
import NearbyPlaces from './NearbyPlaces'

interface PropertyDetailsProps {
    propertyId: number
}

export default function PropertyDetails({ propertyId }: PropertyDetailsProps) {
    const { locale, isRTL } = useLanguage()
    const [property, setProperty] = useState<Property | null>(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [showShareDialog, setShowShareDialog] = useState(false)

    useEffect(() => {
        const loadProperty = async () => {
            try {
                setLoading(true)
                setError(null)
                const propertyData = await fetchPropertyById(propertyId, locale)
                setProperty(propertyData)
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to load property')
            } finally {
                setLoading(false)
            }
        }

        loadProperty()
    }, [propertyId, locale])

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    {/* Enhanced Loading Header */}
                    <div className="animate-pulse space-y-6 mb-8">
                        <div className="h-10 bg-gray-300 rounded w-3/4"></div>
                        <div className="h-6 bg-gray-300 rounded w-1/2"></div>
                    </div>
                    
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                        {/* Left Column - Image Gallery */}
                        <div className="space-y-4">
                            {/* Main Image */}
                            <div className="h-96 bg-gray-300 rounded-2xl animate-pulse"></div>
                            
                            {/* Thumbnail Grid */}
                            <div className="grid grid-cols-4 gap-2">
                                {[...Array(4)].map((_, i) => (
                                    <div key={i} className="h-20 bg-gray-300 rounded-lg animate-pulse"></div>
                                ))}
                            </div>
                        </div>
                        
                        {/* Right Column - Property Info */}
                        <div className="space-y-6">
                            {/* Price Section */}
                            <div className="h-32 bg-gray-300 rounded-2xl animate-pulse"></div>
                            
                            {/* Property Details */}
                            <div className="h-64 bg-gray-300 rounded-2xl animate-pulse"></div>
                            
                            {/* Contact Info */}
                            <div className="h-48 bg-gray-300 rounded-2xl animate-pulse"></div>
                        </div>
                    </div>
                    
                    {/* Additional Loading Sections */}
                    <div className="mt-12 space-y-8">
                        {/* Map Section */}
                        <div className="h-96 bg-gray-300 rounded-2xl animate-pulse"></div>
                        
                        {/* Nearby Places */}
                        <div className="h-64 bg-gray-300 rounded-2xl animate-pulse"></div>
                    </div>
                </div>
            </div>
        )
    }

    if (error) {
        return (
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <div className="text-red-600 text-xl mb-4">{error}</div>
                        <button
                            onClick={() => window.history.back()}
                            className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-200"
                        >
                            {isRTL ? 'العودة' : 'Go Back'}
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    if (!property) {
        return (
            <div className="min-h-screen bg-gray-50 py-8">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <div className="text-gray-600 text-xl mb-4">
                            {isRTL ? 'العقار غير موجود' : 'Property not found'}
                        </div>
                        <button
                            onClick={() => window.history.back()}
                            className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-6 py-3 rounded-lg hover:shadow-lg transition-all duration-200"
                        >
                            {isRTL ? 'العودة' : 'Go Back'}
                        </button>
                    </div>
                </div>
            </div>
        )
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Property Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        {property.title}
                    </h1>
                    <p className="text-lg text-gray-600">
                        {property.description.substring(0, 100)}...
                    </p>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
                    {/* Left Column - Image Gallery and Nearby Places */}
                    <div className="space-y-8">
                        <PropertyGallery images={property.images} title={property.title} />
                        
                        {/* Nearby Places Cards */}
                        <div className="bg-white rounded-2xl shadow-lg p-6">
                            <NearbyPlaces 
                                latitude={property.location_lat} 
                                longitude={property.location_lng}
                            />
                        </div>
                    </div>

                    {/* Right Column - Property Info */}
                    <div>
                        <PropertyInfo property={property} />
                    </div>
                </div>

                {/* Map Section */}
                <div className="mb-12">
                    <PropertyMap 
                        latitude={property.location_lat} 
                        longitude={property.location_lng}
                        title={property.title}
                    />
                </div>

                {/* Nearby Places - Temporarily disabled due to import issue */}
                {/* <div className="mb-12">
                    <NearbyPlaces 
                        latitude={property.location_lat} 
                        longitude={property.location_lng}
                    />
                </div> */}

                {/* Share Property Dialog */}
                <SharePropertyDialog
                    isOpen={showShareDialog}
                    onClose={() => setShowShareDialog(false)}
                    property={property}
                    isRTL={isRTL}
                />
            </div>
        </div>
    )
}