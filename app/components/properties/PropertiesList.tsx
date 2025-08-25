'use client'

import { useState, useEffect } from 'react'
import { Property } from '../../types/property'
import { fetchProperties } from '../../lib/api/properties'
import { useLanguage } from '../../contexts/LanguageContext'
import PropertyCard from './PropertyCard'
import Head from 'next/head'

export default function PropertiesList() {
    const { locale, t, isRTL } = useLanguage()
    const [properties, setProperties] = useState<Property[]>([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState<string | null>(null)
    const [offset, setOffset] = useState(0)
    const [hasMore, setHasMore] = useState(true)
    const [loadingMore, setLoadingMore] = useState(false)
    const [viewMode, setViewMode] = useState<'grid' | 'masonry'>('grid')

    const limit = 12

    useEffect(() => {
        loadInitialProperties()
    }, [locale])

    const loadInitialProperties = async () => {
        try {
            console.log('🔄 Loading initial properties...')
            console.log('📋 Request params:', { limit, offset: 0, locale })
            setLoading(true)
            setError(null)
            const response = await fetchProperties({
                limit,
                offset: 0,
                locale
            })
            console.log('✅ Initial properties loaded:', response.properties.length, 'properties')
            console.log('📊 Properties data:', response.properties)
            setProperties(response.properties)
            setHasMore(response.hasMore)
            setOffset(limit)
        } catch (err) {
            console.error('❌ Failed to load initial properties:', err)
            console.error('❌ Error details:', {
                message: err instanceof Error ? err.message : 'Unknown error',
                stack: err instanceof Error ? err.stack : 'No stack trace'
            })
            setError(err instanceof Error ? err.message : 'Failed to load properties')
        } finally {
            setLoading(false)
        }
    }

    const loadMoreProperties = async () => {
        if (loadingMore || !hasMore) return

        try {
            setLoadingMore(true)
            const response = await fetchProperties({
                limit,
                offset,
                locale
            })
            setProperties(prev => [...prev, ...response.properties])
            setHasMore(response.hasMore)
            setOffset(prev => prev + limit)
        } catch (err) {
            setError(err instanceof Error ? err.message : 'Failed to load more properties')
        } finally {
            setLoadingMore(false)
        }
    }

    const SkeletonCard = () => (
        <div className={`bg-white rounded-xl shadow-sm overflow-hidden animate-pulse border border-gray-200 ${isRTL ? 'font-cairo' : ''}`}>
            <div className="aspect-[4/3] bg-gradient-to-br from-gray-100 to-gray-200"></div>
            <div className="p-5 space-y-4">
                <div className="h-6 bg-gray-200 rounded-lg mb-2 w-3/4"></div>
                <div className="flex items-center">
                    <div className="w-4 h-4 bg-gray-200 rounded-full mr-2"></div>
                    <div className="h-3 bg-gray-200 rounded-lg w-1/2"></div>
                </div>
                <div className="space-y-2">
                    <div className="h-3 bg-gray-100 rounded-lg"></div>
                    <div className="h-3 bg-gray-100 rounded-lg w-5/6"></div>
                    <div className="h-3 bg-gray-100 rounded-lg w-2/3"></div>
                </div>
                <div className="border-t border-gray-100 pt-4 flex justify-between items-center">
                    <div className="h-5 bg-gray-200 rounded-lg w-20"></div>
                    <div className="h-10 bg-gray-200 rounded-lg w-24"></div>
                </div>
            </div>
        </div>
    )

    if (loading) {
        return (
            <>
                <Head>
                    <link
                        href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap"
                        rel="stylesheet"
                    />
                </Head>
                <div className={`min-h-screen bg-gray-50 ${isRTL ? 'font-cairo' : ''}`}>
                    <div className="container mx-auto px-4 sm:px-6 py-12">
                        {/* Header Skeleton */}
                        <div className="mb-12 text-center">
                            <div className="h-10 bg-gray-200 rounded-xl w-80 mx-auto mb-4 animate-pulse"></div>
                            <div className="h-5 bg-gray-100 rounded-lg w-64 mx-auto animate-pulse"></div>
                        </div>

                        {/* Grid Skeleton */}
                        <div className={`${viewMode === 'masonry'
                            ? "columns-1 sm:columns-2 lg:columns-3 xl:columns-4 gap-6 space-y-6"
                            : "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                            }`}>
                            {[...Array(8)].map((_, index) => (
                                <div key={index} className={`break-inside-avoid ${isRTL ? 'rtl' : ''}`}>
                                    <SkeletonCard />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </>
        )
    }

    if (error) {
        return (
            <>
                <Head>
                    <link
                        href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap"
                        rel="stylesheet"
                    />
                </Head>
                <div className={`min-h-screen bg-gray-50 flex items-center justify-center ${isRTL ? 'font-cairo' : ''}`}>
                    <div className={`text-center p-8 bg-white rounded-xl shadow-sm border border-gray-200 max-w-md mx-4 ${isRTL ? 'rtl' : ''}`}>
                        <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-4">
                            <svg className="w-8 h-8 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 9v3.75m9-.75a9 9 0 11-18 0 9 9 0 0118 0zm-9 3.75h.008v.008H12v-.008z" />
                            </svg>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-3">
                            {isRTL ? 'حدث خطأ' : 'Something went wrong'}
                        </h3>
                        <p className="text-gray-600 mb-5">{error}</p>
                        <button
                            onClick={loadInitialProperties}
                            className="bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-lg font-medium text-sm shadow-sm transition-colors duration-200"
                        >
                            {isRTL ? 'المحاولة مرة أخرى' : 'Try Again'}
                        </button>
                    </div>
                </div>
            </>
        )
    }

    return (
        <>
            <Head>
                <link
                    href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap"
                    rel="stylesheet"
                />
            </Head>
            <div className={`min-h-screen bg-gray-50 ${isRTL ? 'font-cairo' : ''}`}>
                <div className="container mx-auto px-4 sm:px-6 py-12">
                    {/* Enhanced Header Section */}
                    <div className={`text-center mb-12 ${isRTL ? 'rtl' : ''}`}>
                        <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-teal-500 to-emerald-600 rounded-xl mb-4 shadow-sm">
                            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M8.25 21v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21m0 0h4.5V3.545M12.75 21h7.5V10.75M2.25 21h1.5m18 0h-18M2.25 9l4.5-1.636M18.75 3l-1.5.545m0 6.205l3 1m1.5.5l-1.5-.5M6.75 7.364L3.75 4.5m0 0l1.5-.5M21 9l-3-1m0 0l-1.5.5M3 9l3 1" />
                            </svg>
                        </div>

                        <h1 className={`text-3xl sm:text-4xl font-bold text-gray-900 mb-3 ${isRTL ? 'rtl' : ''}`}>
                            {isRTL ? 'العقارات المتاحة' : 'Premium Properties'}
                        </h1>

                        <p className={`text-lg text-gray-600 mb-6 max-w-2xl mx-auto ${isRTL ? 'rtl' : ''}`}>
                            {isRTL
                                ? `اكتشف من بين ${properties.length} عقار مميز`
                                : `Discover ${properties.length} exceptional properties`
                            }
                        </p>

                        {/* View Mode Toggle */}
                        <div className={`inline-flex view-toggle ${isRTL ? 'rtl' : ''}`}>
                            <button
                                onClick={() => setViewMode('masonry')}
                                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 flex items-center ${viewMode === 'masonry'
                                    ? 'active'
                                    : ''
                                    } ${isRTL ? 'flex-row-reverse' : ''}`}
                            >
                                <svg className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6A2.25 2.25 0 016 3.75h2.25A2.25 2.25 0 0110.5 6v2.25a2.25 2.25 0 01-2.25 2.25H6a2.25 2.25 0 01-2.25-2.25V6zM3.75 15.75A2.25 2.25 0 016 13.5h2.25a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25H6A2.25 2.25 0 013.75 18v-2.25zM13.5 6a2.25 2.25 0 012.25-2.25H18A2.25 2.25 0 0120.25 6v2.25A2.25 2.25 0 0118 10.5h-2.25A2.25 2.25 0 0113.5 8.25V6zM13.5 15.75a2.25 2.25 0 012.25-2.25H18a2.25 2.25 0 012.25 2.25V18A2.25 2.25 0 0118 20.25h-2.25A2.25 2.25 0 0113.5 18v-2.25z" />
                                </svg>
                                {isRTL ? 'شبكة' : 'Masonry'}
                            </button>
                            <button
                                onClick={() => setViewMode('grid')}
                                className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-200 flex items-center ${viewMode === 'grid'
                                    ? 'active'
                                    : ''
                                    } ${isRTL ? 'flex-row-reverse' : ''}`}
                            >
                                <svg className={`w-5 h-5 ${isRTL ? 'ml-2' : 'mr-2'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                                </svg>
                                {isRTL ? 'قائمة' : 'Grid'}
                            </button>
                        </div>
                    </div>

                    {/* Properties Grid/Masonry */}
                    <div className={
                        viewMode === 'masonry'
                            ? "masonry-layout"
                            : "grid-layout"
                    }>
                        {properties.map((property, index) => (
                            <div
                                key={property.id}
                                className={`${viewMode === 'masonry' ? 'masonry-item' : ''} group ${isRTL ? 'rtl' : ''}`}
                                style={{
                                    animationDelay: `${index * 50}ms`,
                                    animation: 'fadeInUp 0.4s ease-out forwards'
                                }}
                            >
                                <PropertyCard 
                                    property={property} 
                                    viewMode={viewMode}
                                />
                            </div>
                        ))}
                    </div>

                    {/* Load More Section */}
                    {hasMore && (
                        <div className={`text-center mt-12 ${isRTL ? 'rtl' : ''}`}>
                            <button
                                onClick={loadMoreProperties}
                                disabled={loadingMore}
                                className={`relative overflow-hidden bg-gray-900 hover:bg-gray-800 text-white px-8 py-3 rounded-lg font-medium text-sm shadow-sm transition-all duration-200 flex items-center mx-auto ${isRTL ? 'flex-row-reverse' : ''} ${loadingMore ? 'pl-6' : ''}`}
                            >
                                {loadingMore && (
                                    <svg className={`animate-spin w-5 h-5 ${isRTL ? 'ml-3' : 'mr-3'}`} fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3"></circle>
                                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                )}
                                {loadingMore
                                    ? (isRTL ? 'جاري التحميل...' : 'Loading More...')
                                    : (isRTL ? 'عرض المزيد من العقارات' : 'Discover More Properties')
                                }
                                {!loadingMore && (
                                    <svg className={`w-5 h-5 ${isRTL ? 'mr-3 group-hover:-translate-x-1' : 'ml-3 group-hover:translate-x-1'} transition-transform duration-200`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                                    </svg>
                                )}
                            </button>
                        </div>
                    )}

                    {/* End Message */}
                    {!hasMore && properties.length > 0 && (
                        <div className={`text-center mt-12 ${isRTL ? 'rtl' : ''}`}>
                            <div className="inline-flex items-center justify-center w-14 h-14 bg-gray-100 rounded-xl mb-3">
                                <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                                </svg>
                            </div>
                            <p className="text-lg font-medium text-gray-700">
                                {isRTL ? '🎉 تم عرض جميع العقارات المتاحة' : '🎉 You\'ve seen all our properties'}
                            </p>
                            <p className="text-gray-500 mt-1 text-sm">
                                {isRTL ? 'تحقق مرة أخرى قريباً للعقارات الجديدة' : 'Check back soon for new listings'}
                            </p>
                        </div>
                    )}

                    {/* Empty State */}
                    {!loading && properties.length === 0 && (
                        <div className={`text-center py-16 ${isRTL ? 'rtl' : ''}`}>
                            <div className="w-24 h-24 bg-gray-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                                <svg className="w-10 h-10 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                                </svg>
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                {isRTL ? 'لا توجد عقارات حالياً' : 'No Properties Available'}
                            </h3>
                            <p className="text-gray-600">
                                {isRTL ? 'تحقق مرة أخرى قريباً للعقارات الجديدة' : 'Check back soon for new listings'}
                            </p>
                        </div>
                    )}
                </div>

                <style jsx global>{`
                    @font-face {
                        font-family: 'Cairo';
                        font-style: normal;
                        font-weight: 400 700;
                        font-display: swap;
                        src: url(https://fonts.gstatic.com/s/cairo/v28/SLXGc1nY6HkvalIkTpu0xg.woff2) format('woff2');
                        unicode-range: U+0600-06FF, U+200C-200E, U+2010-2011, U+204F, U+2E41, U+FB50-FDFF, U+FE80-FEFC;
                    }
                    
                    body {
                        font-family: ${isRTL ? "'Cairo', sans-serif" : "inherit"};
                    }
                    
                    .rtl {
                        direction: rtl;
                    }
                    
                    .font-cairo {
                        font-family: 'Cairo', sans-serif;
                    }
                    
                    @keyframes fadeInUp {
                        from {
                            opacity: 0;
                            transform: translateY(20px);
                        }
                        to {
                            opacity: 1;
                            transform: translateY(0);
                        }
                    }
                `}</style>
            </div>
        </>
    )
}