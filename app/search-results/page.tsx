'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { usePropertySearch } from '../hooks/searchHook'
import { useLanguage } from '../contexts/LanguageContext'
import PropertyCard from '../components/properties/PropertyCard'

export default function SearchResultsPage() {
    const { isRTL } = useLanguage()
    const router = useRouter()
    const { searchState, clearFilters, generateSearchTerm } = usePropertySearch()
    const [sortBy, setSortBy] = useState('newest')

    // Check if we have properties to display
    useEffect(() => {
        if (searchState.properties.length === 0 && !searchState.isLoading) {
            // If no properties and not loading, redirect back to search
            router.push('/search')
        }
    }, [searchState.properties.length, searchState.isLoading, router])

    const handleBackToSearch = () => {
        router.push('/search')
    }

    const getSortedProperties = () => {
        const properties = [...searchState.properties]

        switch (sortBy) {
            case 'price-low':
                return properties.sort((a, b) => (a.price || 0) - (b.price || 0))
            case 'price-high':
                return properties.sort((a, b) => (b.price || 0) - (a.price || 0))
            case 'area-large':
                return properties.sort((a, b) => (b.area || 0) - (a.area || 0))
            case 'area-small':
                return properties.sort((a, b) => (a.area || 0) - (b.area || 0))
            case 'newest':
            default:
                return properties.sort((a, b) => (b.id || 0) - (a.id || 0))
        }
    }

    const sortedProperties = getSortedProperties()

    if (searchState.isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-blue-600 border-solid mx-auto mb-4"></div>
                    <p className="text-xl font-medium text-gray-700">
                        {isRTL ? 'جاري البحث...' : 'Searching...'}
                    </p>
                </div>
            </div>
        )
    }

    return (
        <div className={`min-h-screen bg-gray-50 ${isRTL ? 'text-right' : 'text-left'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className={`flex items-center justify-between mb-8 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <button
                        onClick={handleBackToSearch}
                        className={`flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
                    >
                        <svg className={`w-5 h-5 ${isRTL ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        {isRTL ? 'العودة للبحث' : 'Back to Search'}
                    </button>

                    <div className={`flex items-center gap-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <span className="text-sm text-gray-600">
                            {isRTL ? 'ترتيب حسب:' : 'Sort by:'}
                        </span>
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="bg-white border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="newest">{isRTL ? 'الأحدث' : 'Newest'}</option>
                            <option value="price-low">{isRTL ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}</option>
                            <option value="price-high">{isRTL ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}</option>
                            <option value="area-large">{isRTL ? 'المساحة: من الأكبر للأصغر' : 'Area: Largest First'}</option>
                            <option value="area-small">{isRTL ? 'المساحة: من الأصغر للأكبر' : 'Area: Smallest First'}</option>
                        </select>
                    </div>
                </div>

                <div className="mb-8">
                    <div className={`flex items-center justify-between mb-4 ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900 mb-2">
                                {isRTL ? 'نتائج البحث' : 'Search Results'}
                            </h1>
                            <p className="text-gray-600">
                                {searchState.properties.length > 0 ? (
                                    isRTL ?
                                        `تم العثور على ${searchState.properties.length} عقار` :
                                        `Found ${searchState.properties.length} properties`
                                ) : (
                                    isRTL ? 'لم يتم العثور على عقارات' : 'No properties found'
                                )}
                            </p>
                        </div>

                        {Object.keys(searchState.filters).length > 0 && (
                            <button
                                onClick={clearFilters}
                                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-4 py-2 rounded-lg font-medium transition-colors"
                            >
                                {isRTL ? 'مسح الفلاتر' : 'Clear Filters'}
                            </button>
                        )}
                    </div>

                    {Object.keys(searchState.filters).length > 0 && (
                        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <div className={`flex items-center gap-2 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                </svg>
                                <span className="font-medium text-blue-800">
                                    {isRTL ? 'البحث الحالي:' : 'Current search:'}
                                </span>
                                <span className="text-blue-700">{generateSearchTerm()}</span>
                            </div>
                        </div>
                    )}
                </div>

                {searchState.properties.length === 0 ? (
                    <div className="text-center py-16">
                        <div className="mb-8">
                            <svg className="w-24 h-24 text-gray-300 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                            </svg>
                        </div>
                        <h3 className="text-2xl font-semibold text-gray-900 mb-4">
                            {isRTL ? 'لم يتم العثور على نتائج' : 'No Results Found'}
                        </h3>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">
                            {isRTL ?
                                'لم نتمكن من العثور على عقارات تطابق معايير البحث الخاصة بك. جرب تعديل الفلاتر أو البحث مرة أخرى.' :
                                'We couldn\'t find any properties matching your search criteria. Try adjusting your filters or search again.'
                            }
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button
                                onClick={clearFilters}
                                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-medium transition-colors"
                            >
                                {isRTL ? 'مسح الفلاتر' : 'Clear All Filters'}
                            </button>
                            <button
                                onClick={handleBackToSearch}
                                className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-3 rounded-lg font-medium transition-colors"
                            >
                                {isRTL ? 'بحث جديد' : 'New Search'}
                            </button>
                        </div>
                    </div>
                ) : (
                    <>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {sortedProperties.map((property, index) => (
                                <div key={property.id || index} className="w-full">
                                    <PropertyCard property={property} viewMode="grid" />
                                </div>
                            ))}
                        </div>


                    </>
                )}

                {searchState.properties.length > 0 && (
                    <div className="mt-12 text-center">
                        <div className="bg-white rounded-lg p-6 shadow-sm border border-gray-200">
                            <h3 className="text-lg font-semibold text-gray-900 mb-2">
                                {isRTL ? 'لم تجد ما تبحث عنه؟' : 'Didn\'t find what you\'re looking for?'}
                            </h3>
                            <p className="text-gray-600 mb-4">
                                {isRTL ?
                                    'جرب تعديل معايير البحث أو تصفح المزيد من العقارات' :
                                    'Try adjusting your search criteria or browse more properties'
                                }
                            </p>
                            <div className="flex flex-col sm:flex-row gap-3 justify-center">
                                <button
                                    onClick={handleBackToSearch}
                                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-medium transition-colors"
                                >
                                    {isRTL ? 'تعديل البحث' : 'Modify Search'}
                                </button>
                                <button
                                    onClick={() => router.push('/properties')}
                                    className="bg-gray-200 hover:bg-gray-300 text-gray-700 px-6 py-2 rounded-lg font-medium transition-colors"
                                >
                                    {isRTL ? 'تصفح جميع العقارات' : 'Browse All Properties'}
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    )
}