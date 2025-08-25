'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useLanguage } from '../../contexts/LanguageContext'

export default function HeroSection() {
    const { t, isRTL } = useLanguage()
    const router = useRouter()
    const [isSearching, setIsSearching] = useState(false)
    const [searchQuery, setSearchQuery] = useState('')

    const handleSearchSubmit = async () => {
        setIsSearching(true)
        setTimeout(() => {
            router.push('/search')
        }, 800)
    }

    const handleSearchBarClick = () => {
        setIsSearching(true)
        setTimeout(() => {
            router.push('/search')
        }, 600)
    }

    const handleKeyPress = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSearchSubmit()
        }
    }

    return (
        <section className="relative bg-gradient-to-br from-green-50 to-teal-50 h-[600px] flex items-center justify-center overflow-hidden">
            {/* Background Image */}
            <div 
                className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-90"
                style={{
                    backgroundImage: "url('https://images.pexels.com/photos/26974755/pexels-photo-26974755/free-photo-of-skyscrapers-in-baghdad-during-sunset.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
                }}
            />
            
            {/* Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-black/20" />

            {/* Loading Overlay */}
            {isSearching && (
                <div className="absolute inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center">
                    <div className="text-center text-white">
                        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-green-400 border-solid mx-auto mb-4"></div>
                        <p className="text-xl font-medium">
                            {isRTL ? 'جاري تحميل البحث...' : 'Loading Search...'}
                        </p>
                    </div>
                </div>
            )}

            {/* Content */}
            <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                    {t.hero.title}
                    <span className="block bg-gradient-to-r from-green-400 to-teal-400 bg-clip-text text-transparent">
                        {t.hero.titleHighlight}
                    </span>
                    {t.hero.location}
                </h1>

                <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-2xl mx-auto">
                    {t.hero.subtitle}
                </p>

                {/* Search Bar */}
                <div className="max-w-3xl mx-auto mb-8">
                    <div className="bg-white/95 backdrop-blur-md rounded-2xl p-2 shadow-2xl border border-white/30">
                        <div className="flex items-center">
                            <div className="flex-1 flex items-center">
                                <div className={`p-4 ${isRTL ? 'mr-2' : 'ml-2'}`}>
                                    <svg className="w-6 h-6 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    onClick={handleSearchBarClick}
                                    onKeyPress={handleKeyPress}
                                    placeholder={isRTL ? 'ابحث عن العقارات حسب الموقع، النوع، أو السعر...' : 'Search properties by location, price or type...'}
                                    className={`flex-1 bg-transparent text-gray-700 placeholder-gray-400 outline-none text-lg py-4 ${isRTL ? 'text-right pr-2' : 'text-left pl-2'}`}
                                    disabled={isSearching}
                                />
                            </div>

                            <button
                                onClick={handleSearchSubmit}
                                disabled={isSearching}
                                className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:transform-none flex items-center gap-2"
                            >
                                {isSearching ? (
                                    <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-white border-solid"></div>
                                ) : (
                                    <>
                                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                        <span className="hidden sm:inline">
                                            {isRTL ? 'بحث' : 'Search'}
                                        </span>
                                    </>
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                    <button
                        onClick={handleSearchBarClick}
                        className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200"
                    >
                        {t.hero.browseProperties}
                    </button>
                    <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-gray-900 transition-all duration-200">
                        {t.hero.downloadApp}
                    </button>
                </div>
            </div>

            {/* Floating Info Cards */}
            <div className={`absolute top-1/4 ${isRTL ? 'right-8' : 'left-8'} hidden lg:block`}>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                    <div className="text-white text-center">
                        <div className="text-2xl font-bold text-green-400">Baghdad</div>
                        <div className="text-sm text-white/80">{isRTL ? 'المركز الرئيسي' : 'Main Center'}</div>
                    </div>
                </div>
            </div>

            <div className={`absolute top-1/3 ${isRTL ? 'left-8' : 'right-8'} hidden lg:block`}>
                <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                    <div className="text-white text-center">
                        <div className="text-2xl font-bold text-teal-400">24/7</div>
                        <div className="text-sm text-white/80">{isRTL ? 'خدمة العملاء' : 'Customer Support'}</div>
                    </div>
                </div>
            </div>
        </section>
    )
}