'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'

interface NearbyPlacesProps {
    latitude: number
    longitude: number
}

interface NearbyPlace {
    type: 'hospital' | 'clinic' | 'police' | 'fire_station' | 'university' | 'school' | 'kindergarten'
    name: string
    distance: number
    lat: number
    lng: number
}

interface OverpassElement {
    type: string
    id: number
    lat: number
    lon: number
    tags?: {
        name?: string
        amenity?: string
        [key: string]: string | undefined
    }
}

interface PlaceCategory {
    type: NearbyPlace['type']
    icon: string
    color: string
    bgColor: string
    label: string
    labelAr: string
}

const PLACE_CATEGORIES: PlaceCategory[] = [
    {
        type: 'hospital',
        icon: '🏥',
        color: 'text-red-500',
        bgColor: 'bg-red-50',
        label: 'Health Centers',
        labelAr: 'المراكز الصحية'
    },
    {
        type: 'clinic',
        icon: '🏥',
        color: 'text-red-500',
        bgColor: 'bg-red-50',
        label: 'Health Centers',
        labelAr: 'المراكز الصحية'
    },
    {
        type: 'police',
        icon: '👮',
        color: 'text-blue-500',
        bgColor: 'bg-blue-50',
        label: 'Police Stations',
        labelAr: 'مراكز الشرطة'
    },
    {
        type: 'fire_station',
        icon: '🚒',
        color: 'text-orange-500',
        bgColor: 'bg-orange-50',
        label: 'Fire Stations',
        labelAr: 'مراكز الإطفاء'
    },
    {
        type: 'university',
        icon: '🎓',
        color: 'text-purple-500',
        bgColor: 'bg-purple-50',
        label: 'Universities',
        labelAr: 'الجامعات'
    },
    {
        type: 'school',
        icon: '🏫',
        color: 'text-green-500',
        bgColor: 'bg-green-50',
        label: 'Schools',
        labelAr: 'المدارس'
    },
    {
        type: 'kindergarten',
        icon: '🏫',
        color: 'text-green-500',
        bgColor: 'bg-green-50',
        label: 'Schools',
        labelAr: 'المدارس'
    }
]

export default function NearbyPlaces({ latitude, longitude }: NearbyPlacesProps) {
    const { isRTL } = useLanguage()
    const [nearbyPlaces, setNearbyPlaces] = useState<NearbyPlace[]>([])
    const [loading, setLoading] = useState(false)
    const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set())

    // Load nearby places (within 700m)
    useEffect(() => {
        const loadNearbyPlaces = async () => {
            setLoading(true)
            
            try {
                const radius = 700 // 700m in meters
                const overpassUrl = 'https://overpass-api.de/api/interpreter'

                // Query for different types of amenities
                const query = `[out:json];
                (
                    node["amenity"="hospital"](around:${radius},${latitude},${longitude});
                    node["amenity"="clinic"](around:${radius},${latitude},${longitude});
                    node["amenity"="doctors"](around:${radius},${latitude},${longitude});
                    node["amenity"="police"](around:${radius},${latitude},${longitude});
                    node["amenity"="fire_station"](around:${radius},${latitude},${longitude});
                    node["amenity"="university"](around:${radius},${latitude},${longitude});
                    node["amenity"="college"](around:${radius},${latitude},${longitude});
                    node["amenity"="school"](around:${radius},${latitude},${longitude});
                    node["amenity"="kindergarten"](around:${radius},${latitude},${longitude});
                );
                out body;
                >;
                out skel qt;`

                const response = await fetch(overpassUrl, {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
                    },
                    body: `data=${encodeURIComponent(query)}`
                })

                const data = await response.json()
                const elements = data.elements as OverpassElement[]

                const places: NearbyPlace[] = elements
                    .filter(element => element.tags?.name) // Only include named places
                    .map(element => {
                        // Determine the type based on amenity
                        let type: NearbyPlace['type'] = 'school'
                        if (element.tags?.amenity === 'hospital' || element.tags?.amenity === 'clinic' || element.tags?.amenity === 'doctors') {
                            type = element.tags.amenity === 'clinic' ? 'clinic' : 'hospital'
                        } else if (element.tags?.amenity === 'police') {
                            type = 'police'
                        } else if (element.tags?.amenity === 'fire_station') {
                            type = 'fire_station'
                        } else if (element.tags?.amenity === 'university' || element.tags?.amenity === 'college') {
                            type = 'university'
                        } else if (element.tags?.amenity === 'kindergarten') {
                            type = 'kindergarten'
                        }

                        // Calculate distance in meters
                        const distance = calculateDistance(
                            latitude,
                            longitude,
                            element.lat,
                            element.lon
                        ) * 1000 // Convert to meters

                        return {
                            type,
                            name: element.tags?.name || 'Unnamed',
                            distance,
                            lat: element.lat,
                            lng: element.lon
                        }
                    })
                    .filter(place => place.distance <= 700) // Filter for 700m range

                setNearbyPlaces(places)
            } catch (error) {
                console.error('Error fetching nearby places:', error)
            } finally {
                setLoading(false)
            }
        }

        loadNearbyPlaces()
    }, [latitude, longitude])

    // Helper function to calculate distance between coordinates
    function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
        const R = 6371 // Radius of the earth in km
        const dLat = deg2rad(lat2 - lat1)
        const dLon = deg2rad(lon2 - lon1)
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2)
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
        return R * c // Distance in km
    }

    function deg2rad(deg: number): number {
        return deg * (Math.PI / 180)
    }

    // Group places by type
    const groupedPlaces = nearbyPlaces.reduce((acc, place) => {
        if (!acc[place.type]) {
            acc[place.type] = []
        }
        acc[place.type].push(place)
        return acc
    }, {} as Record<string, NearbyPlace[]>)

    // Sort places by distance within each category
    Object.keys(groupedPlaces).forEach(type => {
        groupedPlaces[type].sort((a, b) => a.distance - b.distance)
    })

    const toggleCategory = (type: string) => {
        const newExpanded = new Set(expandedCategories)
        if (newExpanded.has(type)) {
            newExpanded.delete(type)
        } else {
            newExpanded.add(type)
        }
        setExpandedCategories(newExpanded)
    }

    const getCategoryInfo = (type: string) => {
        return PLACE_CATEGORIES.find(cat => cat.type === type) || PLACE_CATEGORIES[0]
    }

    if (loading) {
        return (
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className="animate-pulse">
                    <div className="h-6 bg-gray-300 rounded w-48 mb-4"></div>
                    <div className="space-y-3">
                        {[...Array(4)].map((_, i) => (
                            <div key={i} className="h-16 bg-gray-300 rounded-lg"></div>
                        ))}
                    </div>
                </div>
            </div>
        )
    }

    if (nearbyPlaces.length === 0) {
        return (
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                    {isRTL ? 'الأماكن القريبة' : 'Nearby Places'}
                </h3>
                <p className="text-gray-500 text-center py-8">
                    {isRTL ? 'لا توجد أماكن قريبة في نطاق 700 متر' : 'No nearby places found within 700 meters'}
                </p>
            </div>
        )
    }

    return (
        <div className="bg-white rounded-2xl shadow-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">
                {isRTL ? 'الأماكن القريبة (700 متر)' : 'Nearby Places (700m)'}
            </h3>
            
            <div className="space-y-4">
                {Object.entries(groupedPlaces).map(([type, places]) => {
                    const categoryInfo = getCategoryInfo(type)
                    const isExpanded = expandedCategories.has(type)
                    
                    return (
                        <div key={type} className="border border-gray-200 rounded-xl overflow-hidden">
                            <button
                                onClick={() => toggleCategory(type)}
                                className={`w-full p-4 ${categoryInfo.bgColor} hover:bg-opacity-80 transition-all duration-200 flex items-center justify-between`}
                            >
                                <div className={`flex items-center gap-3 ${categoryInfo.color}`}>
                                    <span className="text-2xl">{categoryInfo.icon}</span>
                                    <div className="text-left">
                                        <div className="font-semibold text-gray-900">
                                            {isRTL ? categoryInfo.labelAr : categoryInfo.label}
                                        </div>
                                        <div className="text-sm text-gray-600">
                                            {places.length} {isRTL ? 'مكان' : 'places'}
                                        </div>
                                    </div>
                                </div>
                                <div className={`transform transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}>
                                    <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                    </svg>
                                </div>
                            </button>
                            
                            {isExpanded && (
                                <div className="p-4 bg-gray-50 space-y-3">
                                    {places.map((place, index) => {
                                        const circleClassName = `w-3 h-3 rounded-full ${categoryInfo.color.replace('text-', 'bg-')}`;
                                        return (
                                            <div key={index} className="flex items-center justify-between p-3 bg-white rounded-lg border border-gray-200">
                                                <div className="flex items-center gap-3">
                                                    <div className={circleClassName}></div>
                                                <div>
                                                    <div className="font-medium text-gray-900">{place.name}</div>
                                                    <div className="text-sm text-gray-500">
                                                        {place.distance.toFixed(0)}m {isRTL ? 'بعيداً' : 'away'}
                                                    </div>
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => window.open(`https://www.google.com/maps?q=${place.lat},${place.lng}`, '_blank')}
                                                className="text-blue-600 hover:text-blue-800 text-sm font-medium"
                                            >
                                                {isRTL ? 'عرض على الخريطة' : 'View on Map'}
                                            </button>
                                        </div>
                                    );
                                })}
                                </div>
                            )}
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
