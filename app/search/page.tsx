'use client'

import React, { useState, useEffect } from 'react'
import { usePropertySearch } from '../hooks/searchHook'
import { useCommonFields } from '../hooks/useCommonFields'
import { useLanguage } from '../contexts/LanguageContext'
import SearchChatbot from '../components/search/SearchChatbot'
import Notification from '../components/ui/Notification'

export default function PropertySearchPage() {
    const { isRTL } = useLanguage()
    const [isChatbotVisible, setIsChatbotVisible] = useState(false)
    const [notification, setNotification] = useState<{
        message: string
        type: 'success' | 'error' | 'info'
        isVisible: boolean
    }>({
        message: '',
        type: 'info',
        isVisible: false
    })
    const {
        searchState,
        searchProperties,
        quickSearch,
        updateFilter,
        clearFilters,
        generateSearchTerm,
        setFilters,
        setProperties
    } = usePropertySearch()

    const {
        countries,
        provinces,
        cities,
        propertyTypes,
        offerTypes,
        currencies,
        propertyStyles,
        propertyCategories,
        measurementUnits,
        supplies,
        parking,
        rentDuration,
        propertyArcTypes,
        isLoading: fieldsLoading,
        getProvincesByCountry,
        getCitiesByProvince
    } = useCommonFields()

    // Scroll animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in')
                    }
                })
            },
            { threshold: 0.1 }
        )

        document.querySelectorAll('.fade-in').forEach((el) => {
            observer.observe(el)
        })

        return () => observer.disconnect()
    }, [])

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        try {
            await searchProperties()
        } catch (error) {
            console.error('Search failed:', error)
            setNotification({
                message: isRTL 
                    ? 'فشل في البحث. يرجى المحاولة مرة أخرى.' 
                    : 'Search failed. Please try again.',
                type: 'error',
                isVisible: true
            })
        }
    }

    const handleQuickSearch = async (type: 'apartment' | 'house' | 'buy' | 'rent') => {
        try {
            await quickSearch(type)
        } catch (error) {
            console.error('Quick search failed:', error)
            setNotification({
                message: isRTL 
                    ? 'فشل في البحث السريع. يرجى المحاولة مرة أخرى.' 
                    : 'Quick search failed. Please try again.',
                type: 'error',
                isVisible: true
            })
        }
    }

    const handleChatbotSearchUpdate = (filters: any) => {
        console.log('Chatbot filters received:', filters)
        
        // Map chatbot filters to search form filters
        const mappedFilters: any = {}
        
        // Property Type ID
        if (filters.propertyTypeId) {
            mappedFilters.propertyTypeId = filters.propertyTypeId
        }
        
        // Category ID
        if (filters.categoryId) {
            mappedFilters.categoryId = filters.categoryId
        }
        
        // Style ID
        if (filters.styleId) {
            mappedFilters.styleId = filters.styleId
        }
        
        // City ID
        if (filters.cityId) {
            mappedFilters.cityId = filters.cityId
        }
        
        // Bedrooms
        if (filters.bedrooms) {
            mappedFilters.bedrooms = filters.bedrooms
        }
        
        // Bathrooms
        if (filters.bathrooms) {
            mappedFilters.bathrooms = filters.bathrooms
        }
        
        // Area
        if (filters.area) {
            mappedFilters.area = filters.area
        }
        
        // Budget handling (convert to price ranges)
        if (filters.budget) {
            switch (filters.budget) {
                case 'low':
                    mappedFilters.maxPrice = 100000000 // 100M IQD
                    break
                case 'medium':
                    mappedFilters.minPrice = 100000000 // 100M IQD
                    mappedFilters.maxPrice = 500000000 // 500M IQD
                    break
                case 'high':
                    mappedFilters.minPrice = 500000000 // 500M IQD
                    mappedFilters.maxPrice = 1000000000 // 1B IQD
                    break
                case 'luxury':
                    mappedFilters.minPrice = 1000000000 // 1B IQD
                    break
                case 'custom':
                    // Custom range will be handled separately
                    break
            }
        }
        
        // Only proceed if we have at least one meaningful filter
        const hasValidFilters = Object.keys(mappedFilters).length > 0
        
        if (!hasValidFilters) {
            console.log('No valid filters selected from chatbot')
            setNotification({
                message: isRTL 
                    ? 'لم يتم اختيار أي فلاتر صالحة' 
                    : 'No valid filters selected',
                type: 'info',
                isVisible: true
            })
            return
        }
        
        console.log('Mapped filters:', mappedFilters)
        
        // Update the search form with mapped filters
        setFilters({
            ...searchState.filters,
            ...mappedFilters
        })
        
        // Show success notification
        setNotification({
            message: isRTL 
                ? 'تم تحديث معايير البحث بنجاح! جاري البحث...' 
                : 'Search criteria updated successfully! Searching...',
            type: 'success',
            isVisible: true
        })
        
        // Automatically trigger search
        setTimeout(async () => {
            try {
                await searchProperties()
                
                // Show success notification after search
                setNotification({
                    message: isRTL 
                        ? 'تم العثور على النتائج! يمكنك رؤية العقارات أدناه.' 
                        : 'Results found! You can see the properties below.',
                    type: 'success',
                    isVisible: true
                })
                
            } catch (error) {
                console.error('Chatbot search failed:', error)
                // Show error notification
                setNotification({
                    message: isRTL 
                        ? 'فشل في البحث. يرجى المحاولة مرة أخرى.' 
                        : 'Search failed. Please try again.',
                    type: 'error',
                    isVisible: true
                })
            }
        }, 1000)
        
        // Hide chatbot after search
        setIsChatbotVisible(false)
    }

    const filteredProvinces = getProvincesByCountry(searchState.filters.countryId || '')
    const filteredCities = getCitiesByProvince(searchState.filters.provinceId || '')

    return (
        <div className={`min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 ${isRTL ? 'text-right' : 'text-left'}`}>
            {/* Hero Section */}
            <section className="relative py-20 overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center opacity-10"
                    style={{
                        backgroundImage: "url('https://images.pexels.com/photos/26974755/pexels-photo-26974755/free-photo-of-skyscrapers-in-baghdad-during-sunset.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
                    }}
                />

                <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center fade-in">
                    <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-3xl mb-6 shadow-2xl">
                        <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                        </svg>
                    </div>
                    
                    <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-900">
                        {isRTL ? (
                            <>
                                ابحث عن <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">منزلك المثالي</span>
                            </>
                        ) : (
                            <>
                                Find Your <span className="bg-gradient-to-r from-blue-600 to-indigo-700 bg-clip-text text-transparent">Dream Home</span>
                            </>
                        )}
                    </h1>
                    <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        {isRTL
                            ? 'اكتشف آلاف العقارات في جميع أنحاء العراق مع أحدث التقنيات وأفضل الخدمات'
                            : 'Discover thousands of properties across Iraq with cutting-edge technology and premium services'}
                    </p>
                </div>
            </section>

            {/* Quick Search Buttons */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
                    <button
                        onClick={() => handleQuickSearch('apartment')}
                        disabled={searchState.isQuickLoading && searchState.currentLoadingType === 'apartment'}
                        className="group bg-white border-2 border-gray-200 hover:border-blue-400 hover:bg-blue-50 text-gray-700 p-6 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50"
                    >
                        <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">🏢</div>
                        {searchState.isQuickLoading && searchState.currentLoadingType === 'apartment' ? (
                            <div className="flex items-center justify-center gap-2">
                                <div className="animate-spin h-4 w-4 border-2 border-blue-500 border-t-transparent rounded-full"></div>
                                <span className="text-sm text-blue-600 font-medium">{isRTL ? 'جاري البحث...' : 'Searching...'}</span>
                            </div>
                        ) : (
                            <div className="text-lg">{isRTL ? 'شقق' : 'Apartments'}</div>
                        )}
                    </button>

                    <button
                        onClick={() => handleQuickSearch('house')}
                        disabled={searchState.isQuickLoading && searchState.currentLoadingType === 'house'}
                        className="group bg-white border-2 border-gray-200 hover:border-green-400 hover:bg-green-50 text-gray-700 p-6 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50"
                    >
                        <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">🏠</div>
                        {searchState.isQuickLoading && searchState.currentLoadingType === 'house' ? (
                            <div className="flex items-center justify-center gap-2">
                                <div className="animate-spin h-4 w-4 border-2 border-green-500 border-t-transparent rounded-full"></div>
                                <span className="text-sm text-green-600 font-medium">{isRTL ? 'جاري البحث...' : 'Searching...'}</span>
                            </div>
                        ) : (
                            <div className="text-lg">{isRTL ? 'منازل' : 'Houses'}</div>
                        )}
                    </button>

                    <button
                        onClick={() => handleQuickSearch('buy')}
                        disabled={searchState.isQuickLoading && searchState.currentLoadingType === 'buy'}
                        className="group bg-white border-2 border-gray-200 hover:border-purple-400 hover:bg-purple-50 text-gray-700 p-6 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50"
                    >
                        <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">💰</div>
                        {searchState.isQuickLoading && searchState.currentLoadingType === 'buy' ? (
                            <div className="flex items-center justify-center gap-2">
                                <div className="animate-spin h-4 w-4 border-2 border-purple-500 border-t-transparent rounded-full"></div>
                                <span className="text-sm text-purple-600 font-medium">{isRTL ? 'جاري البحث...' : 'Searching...'}</span>
                            </div>
                        ) : (
                            <div className="text-lg">{isRTL ? 'للبيع' : 'For Sale'}</div>
                        )}
                    </button>

                    <button
                        onClick={() => handleQuickSearch('rent')}
                        disabled={searchState.isQuickLoading && searchState.currentLoadingType === 'rent'}
                        className="group bg-white border-2 border-gray-200 hover:border-teal-400 hover:bg-teal-50 text-gray-700 p-6 rounded-2xl font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-xl disabled:opacity-50"
                    >
                        <div className="text-3xl mb-3 group-hover:scale-110 transition-transform duration-300">🔑</div>
                        {searchState.isQuickLoading && searchState.currentLoadingType === 'rent' ? (
                            <div className="flex items-center justify-center gap-2">
                                <div className="animate-spin h-4 w-4 border-2 border-teal-500 border-t-transparent rounded-full"></div>
                                <span className="text-sm text-teal-600 font-medium">{isRTL ? 'جاري البحث...' : 'Searching...'}</span>
                            </div>
                        ) : (
                            <div className="text-lg">{isRTL ? 'للإيجار' : 'For Rent'}</div>
                        )}
                    </button>
                </div>

                {/* Main Search Form */}
                <form onSubmit={handleSubmit} className="bg-white rounded-3xl shadow-2xl overflow-hidden fade-in border border-gray-100">
                    {/* Form Header */}
                    <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 p-8 text-white text-center relative overflow-hidden">
                        <div className="absolute inset-0 bg-black/10"></div>
                        <div className="relative">
                            <h2 className="text-3xl font-bold mb-2">
                                {isRTL ? 'بحث العقارات المتقدم' : 'Advanced Property Search'}
                            </h2>
                            <p className="text-blue-100 text-lg">
                                {isRTL ? 'استخدم الفلاتر المتقدمة للعثور على العقار المثالي' : 'Use advanced filters to find your perfect property'}
                            </p>
                        </div>
                    </div>

                    <div className="p-8 space-y-10">
                        {/* Location Filters */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-gray-800 flex items-center">
                                <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center mr-3">
                                    <svg className="w-5 h-5 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                                    </svg>
                                </div>
                                {isRTL ? 'موقع العقار' : 'Property Location'}
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Country */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'البلد' : 'Country'}
                                    </label>
                                    <select
                                        value={searchState.filters.countryId || ''}
                                        onChange={(e) => {
                                            const country = countries.find(c => c.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                countryId: e.target.value,
                                                countryName: country?.name || '',
                                                provinceId: '',
                                                provinceName: '',
                                                cityId: '',
                                                cityName: ''
                                            });
                                        }}
                                        disabled={fieldsLoading}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'اختر البلد' : 'Select Country'}</option>
                                        {countries.map(country => (
                                            <option key={country.id} value={country.id}>{country.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Province */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'المحافظة' : 'Province'}
                                    </label>
                                    <select
                                        value={searchState.filters.provinceId || ''}
                                        onChange={(e) => {
                                            const province = filteredProvinces.find(p => p.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                provinceId: e.target.value,
                                                provinceName: province?.name || '',
                                                cityId: '',
                                                cityName: ''
                                            });
                                        }}
                                        disabled={fieldsLoading || !searchState.filters.countryId}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 text-gray-900 transition-all duration-200 hover:border-gray-300 disabled:bg-gray-50 disabled:cursor-not-allowed"
                                    >
                                        <option value="">{isRTL ? 'اختر المحافظة' : 'Select Province'}</option>
                                        {filteredProvinces.map(province => (
                                            <option key={province.id} value={province.id}>{province.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* City */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'المدينة' : 'City'}
                                    </label>
                                    <select
                                        value={searchState.filters.cityId || ''}
                                        onChange={(e) => {
                                            const city = filteredCities.find(c => c.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                cityId: e.target.value,
                                                cityName: city?.name || ''
                                            });
                                        }}
                                        disabled={fieldsLoading || !searchState.filters.provinceId}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 text-gray-900 transition-all duration-200 hover:border-gray-300 disabled:bg-gray-50 disabled:cursor-not-allowed"
                                    >
                                        <option value="">{isRTL ? 'اختر المدينة' : 'Select City'}</option>
                                        {filteredCities.map(city => (
                                            <option key={city.id} value={city.id}>{city.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Property Type Filters */}
                        <div className="space-y-6">
                            <h3 className="text-xl font-bold text-gray-800 flex items-center">
                                <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center mr-3">
                                    <svg className="w-5 h-5 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                    </svg>
                                </div>
                                {isRTL ? 'نوع العقار' : 'Property Type'}
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                {/* Offer Type */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'نوع العرض' : 'Offer Type'}
                                    </label>
                                    <select
                                        value={searchState.filters.offerTypeId || ''}
                                        onChange={(e) => {
                                            const offer = offerTypes.find(o => o.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                offerTypeId: e.target.value,
                                                offerTypeName: offer?.name || ''
                                            });
                                        }}
                                        disabled={fieldsLoading}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'بيع أو إيجار' : 'Buy or Rent'}</option>
                                        {offerTypes.map(offer => (
                                            <option key={offer.id} value={offer.id}>{offer.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Property Type */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'نوع العقار' : 'Property Type'}
                                    </label>
                                    <select
                                        value={searchState.filters.propertyTypeId || ''}
                                        onChange={(e) => {
                                            const type = propertyTypes.find(t => t.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                propertyTypeId: e.target.value,
                                                propertyTypeName: type?.name || ''
                                            });
                                        }}
                                        disabled={fieldsLoading}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'نوع العقار' : 'Property Type'}</option>
                                        {propertyTypes.map(type => (
                                            <option key={type.id} value={type.id}>{type.name}</option>
                                        ))}
                                    </select>
                                </div>

                                {/* Category */}
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'فئة العقار' : 'Category'}
                                    </label>
                                    <select
                                        value={searchState.filters.categoryId || ''}
                                        onChange={(e) => {
                                            const category = propertyCategories.find(c => c.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                categoryId: e.target.value,
                                                categoryName: category?.name || ''
                                            });
                                        }}
                                        disabled={fieldsLoading}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-green-500 focus:ring-4 focus:ring-green-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'فئة العقار' : 'Property Category'}</option>
                                        {propertyCategories.map(category => (
                                            <option key={category.id} value={category.id}>{category.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </div>

                        {/* Advanced Filters */}
                        <div className="space-y-8">
                            <h3 className="text-xl font-bold text-gray-800 flex items-center">
                                <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center mr-3">
                                    <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6V4m0 2a2 2 0 100 4m0-4a2 2 0 110 4m-6 8a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4m6 6v10m6-2a2 2 0 100-4m0 4a2 2 0 100 4m0-4v2m0-6V4" />
                                    </svg>
                                </div>
                                {isRTL ? 'الفلاتر المتقدمة' : 'Advanced Filters'}
                            </h3>

                            {/* Property Style & Currency */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'طراز العقار' : 'Property Style'}
                                    </label>
                                    <select
                                        value={searchState.filters.styleId || ''}
                                        onChange={(e) => {
                                            const style = propertyStyles.find(s => s.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                styleId: e.target.value,
                                                styleName: style?.name || ''
                                            });
                                        }}
                                        disabled={fieldsLoading}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'طراز العقار' : 'Property Style'}</option>
                                        {propertyStyles.map(style => (
                                            <option key={style.id} value={style.id}>{style.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'العملة' : 'Currency'}
                                    </label>
                                    <select
                                        value={searchState.filters.currencyId || ''}
                                        onChange={(e) => {
                                            const currency = currencies.find(c => c.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                currencyId: parseInt(e.target.value),
                                                currencyName: currency?.name || ''
                                            });
                                        }}
                                        disabled={fieldsLoading}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'العملة' : 'Currency'}</option>
                                        {currencies.map(currency => (
                                            <option key={currency.id} value={currency.id}>{currency.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Supply & Parking */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'المرافق' : 'Supply/Utilities'}
                                    </label>
                                    <select
                                        value={searchState.filters.supplyId || ''}
                                        onChange={(e) => {
                                            const supply = supplies.find(s => s.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                supplyId: e.target.value,
                                                supplyName: supply?.name || ''
                                            });
                                        }}
                                        disabled={fieldsLoading}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'اختر المرافق' : 'Select Supply'}</option>
                                        {supplies.map(supply => (
                                            <option key={supply.id} value={supply.id}>{supply.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'موقف السيارات' : 'Parking'}
                                    </label>
                                    <select
                                        value={searchState.filters.parkingId || ''}
                                        onChange={(e) => {
                                            const parkingItem = parking.find(p => p.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                parkingId: e.target.value,
                                                parkingName: parkingItem?.name || ''
                                            });
                                        }}
                                        disabled={fieldsLoading}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'اختر موقف السيارات' : 'Select Parking'}</option>
                                        {parking.map(parkingItem => (
                                            <option key={parkingItem.id} value={parkingItem.id}>{parkingItem.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Rent Duration & Property Arc Type */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'مدة الإيجار' : 'Rent Duration'}
                                    </label>
                                    <select
                                        value={searchState.filters.rentDurationId || ''}
                                        onChange={(e) => {
                                            const duration = rentDuration.find(d => d.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                rentDurationId: e.target.value,
                                                rentDurationName: duration?.name || ''
                                            });
                                        }}
                                        disabled={fieldsLoading}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'اختر مدة الإيجار' : 'Select Rent Duration'}</option>
                                        {rentDuration.map(duration => (
                                            <option key={duration.id} value={duration.id}>{duration.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'نوع العقار' : 'Property Arc Type'}
                                    </label>
                                    <select
                                        value={searchState.filters.propertyArcTypeId || ''}
                                        onChange={(e) => {
                                            const arcType = propertyArcTypes.find(a => a.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                propertyArcTypeId: e.target.value,
                                                propertyArcTypeName: arcType?.name || ''
                                            });
                                        }}
                                        disabled={fieldsLoading}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'اختر نوع العقار' : 'Select Property Arc Type'}</option>
                                        {propertyArcTypes.map(arcType => (
                                            <option key={arcType.id} value={arcType.id}>{arcType.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Measurement Unit */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'وحدة القياس' : 'Measurement Unit'}
                                    </label>
                                    <select
                                        value={searchState.filters.measurementUnitId || ''}
                                        onChange={(e) => {
                                            const unit = measurementUnits.find(u => u.id === parseInt(e.target.value));
                                            setFilters({
                                                ...searchState.filters,
                                                measurementUnitId: e.target.value,
                                                measurementUnitName: unit?.name || ''
                                            });
                                        }}
                                        disabled={fieldsLoading}
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'اختر وحدة القياس' : 'Select Measurement Unit'}</option>
                                        {measurementUnits.map(unit => (
                                            <option key={unit.id} value={unit.id}>{unit.name}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>

                            {/* Bedrooms & Bathrooms */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'غرف النوم' : 'Bedrooms'}
                                    </label>
                                    <select
                                        value={searchState.filters.bedrooms || ''}
                                        onChange={(e) => {
                                            setFilters({
                                                ...searchState.filters,
                                                bedrooms: e.target.value
                                            });
                                        }} 
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'أي عدد' : 'Any'}</option>
                                        <option value="1">{isRTL ? 'غرفة نوم واحدة' : '1 Bedroom'}</option>
                                        <option value="2">{isRTL ? 'غرفتا نوم' : '2 Bedrooms'}</option>
                                        <option value="3">{isRTL ? '3 غرف نوم' : '3 Bedrooms'}</option>
                                        <option value="4">{isRTL ? '4+ غرف نوم' : '4+ Bedrooms'}</option>
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="block text-sm font-semibold text-gray-700">
                                        {isRTL ? 'الحمامات' : 'Bathrooms'}
                                    </label>
                                    <select
                                        value={searchState.filters.bathrooms || ''}
                                        onChange={(e) => {
                                            setFilters({
                                                ...searchState.filters,
                                                bathrooms: e.target.value
                                            });
                                        }} 
                                        className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-purple-500 focus:ring-4 focus:ring-purple-100 text-gray-900 transition-all duration-200 hover:border-gray-300"
                                    >
                                        <option value="">{isRTL ? 'أي عدد' : 'Any'}</option>
                                        <option value="1">{isRTL ? 'حمام واحد' : '1 Bathroom'}</option>
                                        <option value="2">{isRTL ? 'حمامان' : '2 Bathrooms'}</option>
                                        <option value="3">{isRTL ? '3+ حمامات' : '3+ Bathrooms'}</option>
                                    </select>
                                </div>
                            </div>

                            {/* Price Range */}
                            <div className="space-y-4">
                                <label className="block text-sm font-semibold text-gray-700">
                                    {isRTL ? 'نطاق السعر (دينار عراقي)' : 'Price Range (IQD)'}
                                </label>

                                {/* Tier Buttons */}
                                <div className="flex flex-wrap gap-3">
                                    {[
                                        { label: isRTL ? "أي سعر" : "Any", min: "", max: "" },
                                        { label: isRTL ? "≤ ١٠٠ مليون" : "≤ 100M", min: "0", max: "100000000" },
                                        { label: isRTL ? "١٠٠-٢٥٠ مليون" : "100M-250M", min: "100000000", max: "250000000" },
                                        { label: isRTL ? "٢٥٠-٥٠٠ مليون" : "250M-500M", min: "250000000", max: "500000000" },
                                        { label: isRTL ? "≥ ٥٠٠ مليون" : "≥ 500M", min: "500000000", max: "" },
                                    ].map((tier, index) => {
                                        const isSelected = searchState.filters.minPrice === tier.min && searchState.filters.maxPrice === tier.max;
                                        return (
                                            <button
                                                key={index}
                                                type="button"
                                                onClick={() => {
                                                    updateFilter("minPrice", tier.min)
                                                    updateFilter("maxPrice", tier.max)
                                                }}
                                                className={`px-6 py-3 text-sm rounded-xl border-2 transition-all duration-200 font-medium ${
                                                    isSelected
                                                        ? "bg-gradient-to-r from-blue-500 to-indigo-600 border-blue-600 text-white shadow-lg"
                                                        : "bg-white border-gray-300 hover:border-blue-400 hover:bg-blue-50 text-gray-900 hover:text-gray-900"
                                                }`}
                                            >
                                                {tier.label}
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Manual Input */}
                                <div className="flex items-center gap-4 mt-4">
                                    <div className="relative flex-1">
                                        <input
                                            type="number"
                                            placeholder={isRTL ? "الحد الأدنى" : "Min"}
                                            value={searchState.filters.minPrice || ""}
                                            onChange={(e) => {
                                                setFilters({
                                                    ...searchState.filters,
                                                    minPrice: e.target.value
                                                });
                                            }} 
                                            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 text-gray-900 transition-all duration-200"
                                        />
                                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                                            <span className="text-gray-500 font-medium">{isRTL ? "د.ع" : "IQD"}</span>
                                        </div>
                                    </div>
                                    <span className="text-gray-400 mx-2 text-xl font-bold">–</span>
                                    <div className="relative flex-1">
                                        <input
                                            type="number"
                                            placeholder={isRTL ? "الحد الأقصى" : "Max"}
                                            value={searchState.filters.maxPrice || ""}
                                            onChange={(e) => {
                                                setFilters({
                                                    ...searchState.filters,
                                                    maxPrice: e.target.value
                                                });
                                            }} 
                                            className="w-full p-4 border-2 border-gray-200 rounded-xl focus:border-blue-500 focus:ring-4 focus:ring-blue-100 text-gray-900 transition-all duration-200"
                                        />
                                        <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none">
                                            <span className="text-gray-500 font-medium">{isRTL ? "د.ع" : "IQD"}</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Area Range */}
                            <div className="space-y-4">
                                <label className="block text-sm font-semibold text-gray-700">
                                    {isRTL ? 'نطاق المساحة (م²)' : 'Area Range (sqm)'}
                                </label>
                                <div className="px-2">
                                    <input
                                        type="range"
                                        min="0"
                                        max="1000"
                                        step="10"
                                        value={searchState.filters.minArea || 0}
                                        onChange={(e) => {
                                            setFilters({
                                                ...searchState.filters,
                                                minArea: e.target.value
                                            });
                                        }} 
                                        className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider"
                                    />
                                    <input
                                        type="range"
                                        min="0"
                                        max="1000"
                                        step="10"
                                        value={searchState.filters.maxArea || 1000}
                                        onChange={(e) => {
                                            setFilters({
                                                ...searchState.filters,
                                                maxArea: e.target.value
                                            });
                                        }} 
                                        className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer slider mt-4"
                                    />
                                </div>
                                <div className="flex justify-between text-sm text-gray-600 font-medium">
                                    <span>{searchState.filters.minArea || 0} {isRTL ? 'م²' : 'sqm'}</span>
                                    <span>{searchState.filters.maxArea || 1000} {isRTL ? 'م²' : 'sqm'}</span>
                                </div>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8 border-t border-gray-200">
                            <button
                                type="submit"
                                disabled={searchState.isLoading}
                                className="bg-gradient-to-r from-blue-600 to-indigo-700 hover:from-blue-700 hover:to-indigo-800 disabled:opacity-50 text-white py-5 px-10 rounded-2xl font-bold text-lg transition-all transform hover:scale-105 disabled:transform-none flex items-center gap-3 shadow-lg hover:shadow-xl"
                            >
                                {searchState.isLoading ? (
                                    <>
                                        <div className="animate-spin h-6 w-6 border-3 border-white border-t-transparent rounded-full"></div>
                                        {isRTL ? 'جاري البحث...' : 'Searching...'}
                                    </>
                                ) : (
                                    <>
                                        🔍 {isRTL ? 'البحث عن العقارات' : 'Search Properties'}
                                    </>
                                )}
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    clearFilters();
                                    // Also clear the properties to reset the search results
                                    setProperties([]);
                                }}
                                disabled={searchState.isLoading}
                                className="bg-white hover:bg-gray-50 text-gray-700 py-5 px-8 rounded-2xl font-bold text-lg transition-all border-2 border-gray-200 hover:border-gray-300 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                            >
                                🗑️ {isRTL ? 'مسح الفلاتر' : 'Clear Filters'}
                            </button>
                        </div>

                        {/* Loading Overlay for Search */}
                        {searchState.isLoading && (
                            <div className="fixed inset-0 bg-black/20 backdrop-blur-sm z-50 flex items-center justify-center">
                                <div className="bg-white rounded-2xl p-8 shadow-2xl max-w-md mx-4 text-center">
                                    <div className="animate-spin h-16 w-16 border-4 border-blue-500 border-t-transparent rounded-full mx-auto mb-4"></div>
                                    <h3 className="text-xl font-bold text-gray-800 mb-2">
                                        {isRTL ? 'جاري البحث...' : 'Searching...'}
                                    </h3>
                                    <p className="text-gray-600">
                                        {isRTL ? 'يرجى الانتظار بينما نبحث عن العقارات المناسبة' : 'Please wait while we search for suitable properties'}
                                    </p>
                                </div>
                            </div>
                        )}

                        {/* Current Search Display */}
                        {Object.keys(searchState.filters).length > 0 && (
                            <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border-2 border-blue-200 rounded-xl p-6 text-center">
                                <span className="text-blue-800 font-semibold text-lg">
                                    {isRTL ? 'البحث الحالي: ' : 'Current search: '}
                                    {generateSearchTerm()}
                                </span>
                            </div>
                        )}
                    </div>
                </form>
            </div>

            <style jsx>{`
                @keyframes fade-in {
                    from {
                        opacity: 0;
                        transform: translateY(20px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in {
                    animation: fade-in 0.6s ease-out forwards;
                }
                .fade-in {
                    opacity: 0;
                    transform: translateY(20px);
                }
                .slider::-webkit-slider-thumb {
                    appearance: none;
                    height: 20px;
                    width: 20px;
                    border-radius: 50%;
                    background: #3b82f6;
                    cursor: pointer;
                    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
                }
                .slider::-moz-range-thumb {
                    height: 20px;
                    width: 20px;
                    border-radius: 50%;
                    background: #3b82f6;
                    cursor: pointer;
                    border: none;
                    box-shadow: 0 2px 6px rgba(0, 0, 0, 0.2);
                }
            `}</style>

            {/* Chatbot Toggle Button */}
            <button
                onClick={() => setIsChatbotVisible(!isChatbotVisible)}
                className="fixed bottom-4 left-4 z-40 w-16 h-16 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white rounded-full shadow-2xl hover:shadow-3xl transition-all duration-300 transform hover:scale-110 flex items-center justify-center text-2xl"
                title={isRTL ? 'مساعد البحث الذكي' : 'AI Search Assistant'}
            >
                {isChatbotVisible ? '✕' : '🤖'}
            </button>

            {/* Floating Chat Indicator */}
            {!isChatbotVisible && (
                <div className="fixed bottom-20 left-4 z-30 bg-white rounded-full shadow-lg px-3 py-2 border border-gray-200">
                    <p className="text-xs text-gray-600 whitespace-nowrap">
                        {isRTL ? 'اضغط للدردشة مع المساعد' : 'Click to chat with AI'}
                    </p>
                </div>
            )}

            {/* Search Chatbot */}
            <SearchChatbot
                isVisible={isChatbotVisible}
                onToggle={() => setIsChatbotVisible(!isChatbotVisible)}
                onSearchUpdate={handleChatbotSearchUpdate}
            />

            {/* Notification */}
            <Notification
                message={notification.message}
                type={notification.type}
                isVisible={notification.isVisible}
                onClose={() => setNotification(prev => ({ ...prev, isVisible: false }))}
            />

            {/* Search Results Section */}
            {searchState.properties.length > 0 && (
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                        <div className="text-center mb-8">
                            <h2 className="text-3xl font-bold text-gray-800 mb-4">
                                {isRTL ? 'نتائج البحث' : 'Search Results'}
                            </h2>
                            <p className="text-gray-600 text-lg">
                                {isRTL 
                                    ? `تم العثور على ${searchState.properties.length} عقار` 
                                    : `Found ${searchState.properties.length} properties`
                                }
                            </p>
                        </div>
                        
                        {/* Results Grid */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                            {searchState.properties.map((property) => (
                                <div key={property.id} className="bg-gray-50 rounded-2xl p-6 hover:shadow-lg transition-shadow">
                                    <div className="aspect-video bg-gray-200 rounded-xl mb-4 flex items-center justify-center">
                                        <span className="text-gray-500 text-sm">
                                            {isRTL ? 'صورة العقار' : 'Property Image'}
                                        </span>
                                    </div>
                                    <h3 className="font-bold text-lg text-gray-800 mb-2">
                                        {property.title || (isRTL ? 'عقار للبيع' : 'Property for Sale')}
                                    </h3>
                                    <p className="text-gray-600 text-sm mb-3">
                                        {property.description || (isRTL ? 'وصف العقار' : 'Property description')}
                                    </p>
                                    <div className="flex items-center justify-between">
                                        <span className="text-blue-600 font-bold text-lg">
                                            {property.price ? `${property.price} د.ع` : 'السعر حسب الطلب'}
                                        </span>
                                        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors">
                                            {isRTL ? 'عرض التفاصيل' : 'View Details'}
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}