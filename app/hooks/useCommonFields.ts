'use client'

import { useState, useEffect, useCallback } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import {
    fetchCountries, fetchProvinces, fetchCities, fetchPropertyTypes,
    fetchOfferTypes, fetchCurrencies, fetchPropertyStyles, fetchPropertyCategories,
    fetchMeasurementUnits, fetchSupplies, fetchParking, fetchRentDuration, fetchPropertyArcTypes
} from '../lib/api/commonFields'
import {
    Country, Province, City, PropertyType, OfferType, Currency,
    PropertyStyle, PropertyCategory, MeasurementUnit, Supply, Parking, RentDuration, PropertyArcType
} from '../types/commonFields'

// Cache interface for storing common fields data
interface CommonFieldsCache {
    [key: string]: {
        data: any[]
        timestamp: number
        locale: string
    }
}

// Cache duration: 1 hour (3600000 milliseconds)
const CACHE_DURATION = 3600000

// Global cache object (shared across all instances)
const globalCache: CommonFieldsCache = {}

// Helper function to get cache key
const getCacheKey = (type: string, locale: string) => `${type}_${locale}`

// Helper function to check if cache is valid
const isCacheValid = (cacheEntry: any) => {
    if (!cacheEntry) return false
    const now = Date.now()
    return (now - cacheEntry.timestamp) < CACHE_DURATION
}

// Helper function to get cached data or fetch new data
const getCachedOrFetch = async <T>(
    type: string,
    locale: string,
    fetchFunction: (locale?: string) => Promise<T[]>
): Promise<T[]> => {
    const cacheKey = getCacheKey(type, locale)
    const cached = globalCache[cacheKey]

    // Check if we have valid cached data
    if (isCacheValid(cached) && cached.locale === locale) {
        console.log(`📦 Using cached data for ${type} (${locale})`)
        return cached.data as T[]
    }

    // Fetch new data
    console.log(`🔄 Fetching fresh data for ${type} (${locale})`)
    try {
        const data = await fetchFunction(locale)
        
        // Cache the new data
        globalCache[cacheKey] = {
            data,
            timestamp: Date.now(),
            locale
        }
        
        console.log(`✅ Cached fresh data for ${type} (${locale}): ${data.length} items`)
        return data
    } catch (error) {
        console.error(`❌ Failed to fetch ${type}:`, error)
        
        // If we have stale cached data, return it as fallback
        if (cached && cached.data.length > 0) {
            console.log(`⚠️ Using stale cached data for ${type} as fallback`)
            return cached.data as T[]
        }
        
        return []
    }
}

interface CommonFieldsState {
    countries: Country[]
    provinces: Province[]
    cities: City[]
    propertyTypes: PropertyType[]
    offerTypes: OfferType[]
    currencies: Currency[]
    propertyStyles: PropertyStyle[]
    propertyCategories: PropertyCategory[]
    measurementUnits: MeasurementUnit[]
    supplies: Supply[]
    parking: Parking[]
    rentDuration: RentDuration[]
    propertyArcTypes: PropertyArcType[]
    isLoading: boolean
    error: string | null
}

// Comprehensive fallback data for critical fields
const fallbackData = {
    countries: [
        { id: 1, sequence: 1, name: 'Iraq', province_ids: [1, 2, 3, 4, 5] }
    ],
    provinces: [
        { id: 1, sequence: 1, name: 'Baghdad', country_id: 1, city_ids: [1, 2, 3] },
        { id: 2, sequence: 2, name: 'Basra', country_id: 1, city_ids: [4, 5, 6] },
        { id: 3, sequence: 3, name: 'Mosul', country_id: 1, city_ids: [7, 8, 9] },
        { id: 4, sequence: 4, name: 'Erbil', country_id: 1, city_ids: [10, 11, 12] },
        { id: 5, sequence: 5, name: 'Sulaymaniyah', country_id: 1, city_ids: [13, 14, 15] }
    ],
    cities: [
        { id: 1, sequence: 1, name: 'Baghdad', province_id: 1 },
        { id: 2, sequence: 2, name: 'Basra', province_id: 2 },
        { id: 3, sequence: 3, name: 'Mosul', province_id: 3 },
        { id: 4, sequence: 4, name: 'Erbil', province_id: 4 },
        { id: 5, sequence: 5, name: 'Sulaymaniyah', province_id: 5 }
    ],
    currencies: [
        { id: 87, name: 'Iraqi Dinar', symbol: 'IQD' },
        { id: 1, name: 'US Dollar', symbol: 'USD' }
    ],
    offerTypes: [
        { id: 1, sequence: 1, name: 'Sale' },
        { id: 2, sequence: 2, name: 'Rent' }
    ],
    propertyTypes: [
        { id: 1, sequence: 1, name: 'House' },
        { id: 2, sequence: 2, name: 'Apartment' },
        { id: 3, sequence: 3, name: 'Villa' },
        { id: 4, sequence: 4, name: 'Office' },
        { id: 5, sequence: 5, name: 'Shop' }
    ],
    propertyStyles: [
        { id: 1, sequence: 1, name: 'Modern' },
        { id: 2, sequence: 2, name: 'Traditional' },
        { id: 3, sequence: 3, name: 'Classic' },
        { id: 4, sequence: 4, name: 'Contemporary' }
    ],
    propertyCategories: [
        { id: 1, sequence: 1, name: 'Residential' },
        { id: 2, sequence: 2, name: 'Commercial' },
        { id: 3, sequence: 3, name: 'Industrial' },
        { id: 4, sequence: 4, name: 'Land' }
    ],
    measurementUnits: [
        { id: 1, sequence: 1, name: 'Square Meter' },
        { id: 2, sequence: 2, name: 'Square Feet' }
    ],
    supplies: [
        { id: 1, sequence: 1, name: 'Furnished' },
        { id: 2, sequence: 2, name: 'Semi-Furnished' },
        { id: 3, sequence: 3, name: 'Unfurnished' }
    ],
    parking: [
        { id: 1, sequence: 1, name: 'Available' },
        { id: 2, sequence: 2, name: 'Not Available' }
    ],
    rentDuration: [
        { id: 1, sequence: 1, name: 'Monthly' },
        { id: 2, sequence: 2, name: 'Yearly' }
    ],
    propertyArcTypes: [
        { id: 1, sequence: 1, name: 'Residential' },
        { id: 2, sequence: 2, name: 'Commercial' }
    ]
}

const fallbackDataArabic = {
    countries: [
        { id: 1, sequence: 1, name: 'العراق', province_ids: [1, 2, 3, 4, 5] }
    ],
    provinces: [
        { id: 1, sequence: 1, name: 'بغداد', country_id: 1, city_ids: [1, 2, 3] },
        { id: 2, sequence: 2, name: 'البصرة', country_id: 1, city_ids: [4, 5, 6] },
        { id: 3, sequence: 3, name: 'الموصل', country_id: 1, city_ids: [7, 8, 9] },
        { id: 4, sequence: 4, name: 'أربيل', country_id: 1, city_ids: [10, 11, 12] },
        { id: 5, sequence: 5, name: 'السليمانية', country_id: 1, city_ids: [13, 14, 15] }
    ],
    cities: [
        { id: 1, sequence: 1, name: 'بغداد', province_id: 1 },
        { id: 2, sequence: 2, name: 'البصرة', province_id: 2 },
        { id: 3, sequence: 3, name: 'الموصل', province_id: 3 },
        { id: 4, sequence: 4, name: 'أربيل', province_id: 4 },
        { id: 5, sequence: 5, name: 'السليمانية', province_id: 5 }
    ],
    currencies: [
        { id: 87, name: 'دينار عراقي', symbol: 'د.ع' },
        { id: 1, name: 'دولار أمريكي', symbol: '$' }
    ],
    offerTypes: [
        { id: 1, sequence: 1, name: 'للبيع' },
        { id: 2, sequence: 2, name: 'للإيجار' }
    ],
    propertyTypes: [
        { id: 1, sequence: 1, name: 'منزل' },
        { id: 2, sequence: 2, name: 'شقة' },
        { id: 3, sequence: 3, name: 'فيلا' },
        { id: 4, sequence: 4, name: 'مكتب' },
        { id: 5, sequence: 5, name: 'محل' }
    ],
    propertyStyles: [
        { id: 1, sequence: 1, name: 'حديث' },
        { id: 2, sequence: 2, name: 'تقليدي' },
        { id: 3, sequence: 3, name: 'كلاسيكي' },
        { id: 4, sequence: 4, name: 'معاصر' }
    ],
    propertyCategories: [
        { id: 1, sequence: 1, name: 'سكني' },
        { id: 2, sequence: 2, name: 'تجاري' },
        { id: 3, sequence: 3, name: 'صناعي' },
        { id: 4, sequence: 4, name: 'أرض' }
    ],
    measurementUnits: [
        { id: 1, sequence: 1, name: 'متر مربع' },
        { id: 2, sequence: 2, name: 'قدم مربع' }
    ],
    supplies: [
        { id: 1, sequence: 1, name: 'مفروش' },
        { id: 2, sequence: 2, name: 'نصف مفروش' },
        { id: 3, sequence: 3, name: 'غير مفروش' }
    ],
    parking: [
        { id: 1, sequence: 1, name: 'متوفر' },
        { id: 2, sequence: 2, name: 'غير متوفر' }
    ],
    rentDuration: [
        { id: 1, sequence: 1, name: 'شهري' },
        { id: 2, sequence: 2, name: 'سنوي' }
    ],
    propertyArcTypes: [
        { id: 1, sequence: 1, name: 'سكني' },
        { id: 2, sequence: 2, name: 'تجاري' }
    ]
}

export function useCommonFields() {
    const { locale, isRTL } = useLanguage()
    const [state, setState] = useState<CommonFieldsState>({
        countries: [],
        provinces: [],
        cities: [],
        propertyTypes: [],
        offerTypes: [],
        currencies: [],
        propertyStyles: [],
        propertyCategories: [],
        measurementUnits: [],
        supplies: [],
        parking: [],
        rentDuration: [],
        propertyArcTypes: [],
        isLoading: true,
        error: null
    })

    // Load priority data immediately (like Flutter project)
    useEffect(() => {
        const fallbacks = isRTL ? fallbackDataArabic : fallbackData
        
        setState(prev => ({
            ...prev,
            countries: fallbacks.countries,
            provinces: fallbacks.provinces,
            cities: fallbacks.cities,
            currencies: fallbacks.currencies,
            offerTypes: fallbacks.offerTypes,
            propertyTypes: fallbacks.propertyTypes,
            propertyStyles: fallbacks.propertyStyles,
            propertyCategories: fallbacks.propertyCategories,
            measurementUnits: fallbacks.measurementUnits,
            supplies: fallbacks.supplies,
            parking: fallbacks.parking,
            rentDuration: fallbacks.rentDuration,
            propertyArcTypes: fallbacks.propertyArcTypes,
            isLoading: false
        }))
    }, [isRTL])

    // Load priority data from API first (like Flutter project) with caching
    useEffect(() => {
        const loadPriorityData = async () => {
            try {
                const fallbacks = isRTL ? fallbackDataArabic : fallbackData

                // Load priority data first (countries, provinces, cities, offer types) with caching
                const [
                    countriesResult,
                    provincesResult,
                    citiesResult,
                    offerTypesResult
                ] = await Promise.allSettled([
                    getCachedOrFetch('countries', locale, fetchCountries),
                    getCachedOrFetch('provinces', locale, fetchProvinces),
                    getCachedOrFetch('cities', locale, fetchCities),
                    getCachedOrFetch('offerTypes', locale, fetchOfferTypes)
                ])

                setState(prev => ({
                    ...prev,
                    countries: countriesResult.status === 'fulfilled' && countriesResult.value.length > 0
                        ? countriesResult.value : fallbacks.countries,
                    provinces: provincesResult.status === 'fulfilled' && provincesResult.value.length > 0
                        ? provincesResult.value : fallbacks.provinces,
                    cities: citiesResult.status === 'fulfilled' && citiesResult.value.length > 0
                        ? citiesResult.value : fallbacks.cities,
                    offerTypes: offerTypesResult.status === 'fulfilled' && offerTypesResult.value.length > 0
                        ? offerTypesResult.value : fallbacks.offerTypes
                }))
            } catch (error) {
                console.warn('Priority data failed to load, using fallbacks:', error)
            }
        }

        // Load priority data immediately
        loadPriorityData()
    }, [locale, isRTL])

    // Load remaining data in background (like Flutter project) with caching
    useEffect(() => {
        const loadRemainingData = async () => {
            try {
                const fallbacks = isRTL ? fallbackDataArabic : fallbackData

                // Load remaining data with caching
                const [
                    propertyTypesResult,
                    currenciesResult,
                    propertyStylesResult,
                    propertyCategoriesResult,
                    measurementUnitsResult,
                    suppliesResult,
                    parkingResult,
                    rentDurationResult,
                    propertyArcTypesResult
                ] = await Promise.allSettled([
                    getCachedOrFetch('propertyTypes', locale, fetchPropertyTypes),
                    getCachedOrFetch('currencies', locale, fetchCurrencies),
                    getCachedOrFetch('propertyStyles', locale, fetchPropertyStyles),
                    getCachedOrFetch('propertyCategories', locale, fetchPropertyCategories),
                    getCachedOrFetch('measurementUnits', locale, fetchMeasurementUnits),
                    getCachedOrFetch('supplies', locale, fetchSupplies),
                    getCachedOrFetch('parking', locale, fetchParking),
                    getCachedOrFetch('rentDuration', locale, fetchRentDuration),
                    getCachedOrFetch('propertyArcTypes', locale, fetchPropertyArcTypes)
                ])

                setState(prev => ({
                    ...prev,
                    propertyTypes: propertyTypesResult.status === 'fulfilled' && propertyTypesResult.value.length > 0
                        ? propertyTypesResult.value : fallbacks.propertyTypes,
                    currencies: currenciesResult.status === 'fulfilled' && currenciesResult.value.length > 0
                        ? currenciesResult.value : fallbacks.currencies,
                    propertyStyles: propertyStylesResult.status === 'fulfilled' && propertyStylesResult.value.length > 0
                        ? propertyStylesResult.value : fallbacks.propertyStyles,
                    propertyCategories: propertyCategoriesResult.status === 'fulfilled' && propertyCategoriesResult.value.length > 0
                        ? propertyCategoriesResult.value : fallbacks.propertyCategories,
                    measurementUnits: measurementUnitsResult.status === 'fulfilled' && measurementUnitsResult.value.length > 0
                        ? measurementUnitsResult.value : fallbacks.measurementUnits,
                    supplies: suppliesResult.status === 'fulfilled' && suppliesResult.value.length > 0
                        ? suppliesResult.value : fallbacks.supplies,
                    parking: parkingResult.status === 'fulfilled' && parkingResult.value.length > 0
                        ? parkingResult.value : fallbacks.parking,
                    rentDuration: rentDurationResult.status === 'fulfilled' && rentDurationResult.value.length > 0
                        ? rentDurationResult.value : fallbacks.rentDuration,
                    propertyArcTypes: propertyArcTypesResult.status === 'fulfilled' && propertyArcTypesResult.value.length > 0
                        ? propertyArcTypesResult.value : fallbacks.propertyArcTypes
                }))
            } catch (error) {
                console.warn('Remaining data failed to load, using fallbacks:', error)
            } finally {
                setState(prev => ({ ...prev, isLoading: false }))
            }
        }

        // Load remaining data after a short delay (like Flutter project)
        const timer = setTimeout(loadRemainingData, 100)
        return () => clearTimeout(timer)
    }, [locale, isRTL])

    const getFieldName = useCallback((id: number, fieldType: string): string => {
        if (state.isLoading) return isRTL ? 'جاري التحميل...' : 'Loading...'

        try {
            switch (fieldType.toLowerCase()) {
                case 'country':
                    return state.countries.find(item => item.id === id)?.name || (isRTL ? 'بلد غير معروف' : 'Unknown Country')
                case 'province':
                    return state.provinces.find(item => item.id === id)?.name || (isRTL ? 'محافظة غير معروفة' : 'Unknown Province')
                case 'city':
                    return state.cities.find(item => item.id === id)?.name || (isRTL ? 'مدينة غير معروفة' : 'Unknown City')
                case 'propertytype':
                case 'types':
                    return state.propertyTypes.find(item => item.id === id)?.name || (isRTL ? 'نوع غير معروف' : 'Unknown Type')
                case 'offertype':
                    return state.offerTypes.find(item => item.id === id)?.name || (isRTL ? 'عرض غير معروف' : 'Unknown Offer')
                case 'currency':
                    const currency = state.currencies.find(item => item.id === id)
                    if (currency) return currency.name
                    return isRTL ? 'دينار عراقي' : 'IQD'
                case 'propertystyle':
                case 'style':
                    return state.propertyStyles.find(item => item.id === id)?.name || (isRTL ? 'طراز غير معروف' : 'Unknown Style')
                case 'propertycategory':
                case 'category':
                    return state.propertyCategories.find(item => item.id === id)?.name || (isRTL ? 'فئة غير معروفة' : 'Unknown Category')
                case 'measurementunit':
                    return state.measurementUnits.find(item => item.id === id)?.name || (isRTL ? 'وحدة غير معروفة' : 'Unknown Unit')
                case 'supply':
                    return state.supplies.find(item => item.id === id)?.name || (isRTL ? 'تجهيز غير معروف' : 'Unknown Supply')
                case 'parking':
                    return state.parking.find(item => item.id === id)?.name || (isRTL ? 'موقف غير معروف' : 'Unknown Parking')
                case 'rentduration':
                    return state.rentDuration.find(item => item.id === id)?.name || (isRTL ? 'مدة غير معروفة' : 'Unknown Duration')
                case 'propertyarc':
                    return state.propertyArcTypes.find(item => item.id === id)?.name || (isRTL ? 'نوع قوس غير معروف' : 'Unknown Arc Type')
                default:
                    return isRTL ? 'غير معروف' : 'Unknown'
            }
        } catch {
            return 'N/A'
        }
    }, [state, isRTL])

    // Helper functions like Flutter project
    const getProvincesByCountry = useCallback((countryId: string) => {
        return state.provinces.filter(province => province.country_id === parseInt(countryId))
    }, [state.provinces])

    const getCitiesByProvince = useCallback((provinceId: string) => {
        return state.cities.filter(city => city.province_id === parseInt(provinceId))
    }, [state.cities])

    // Function to manually refresh cache for a specific type
    const refreshCache = useCallback(async (type: string) => {
        const cacheKey = getCacheKey(type, locale)
        delete globalCache[cacheKey]
        console.log(`🔄 Cache cleared for ${type}, will fetch fresh data on next request`)
    }, [locale])

    // Function to clear all cache
    const clearAllCache = useCallback(() => {
        Object.keys(globalCache).forEach(key => {
            delete globalCache[key]
        })
        console.log('🗑️ All cache cleared')
    }, [])

    // Function to get cache status
    const getCacheStatus = useCallback(() => {
        const now = Date.now()
        const status = Object.entries(globalCache).map(([key, entry]) => ({
            type: key,
            age: Math.round((now - entry.timestamp) / 1000), // age in seconds
            isValid: isCacheValid(entry),
            itemCount: entry.data.length,
            locale: entry.locale
        }))
        return status
    }, [])

    return {
        ...state,
        getFieldName,
        getProvincesByCountry,
        getCitiesByProvince,
        refreshCache,
        clearAllCache,
        getCacheStatus
    }
}