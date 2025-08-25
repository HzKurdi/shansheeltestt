'use client'

import { useEffect, useRef, useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'

interface PropertyMapProps {
    latitude: number
    longitude: number
    title: string
}

interface NearbyPlace {
    type: 'hospital' | 'police' | 'fire_station' | 'university' | 'school'
    name: string
    distance: number
    lat: number
    lng: number
}

interface OverpassElement {
    type: string;
    id: number;
    lat: number;
    lon: number;
    tags?: {
        name?: string;
        amenity?: string;
        [key: string]: string | undefined;
    };
}

// Built-in SVG Icons as React components
const Icons = {
    Hospital: () => (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M3 4a1 1 0 011-1h12a1 1 0 011 1v12a1 1 0 01-1 1H4a1 1 0 01-1-1V4zm7-1a1 1 0 00-1 1v2H7a1 1 0 000 2h2v2a1 1 0 002 0V8h2a1 1 0 000-2h-2V4a1 1 0 00-1-1z" clipRule="evenodd" />
        </svg>
    ),
    Police: () => (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M2.166 4.999A11.954 11.954 0 0010 1.944 11.954 11.954 0 0017.834 5c.11.65.166 1.32.166 2.001 0 5.225-3.34 9.67-8 11.317C5.34 16.67 2 12.225 2 7c0-.682.057-1.35.166-2.001zm11.541 3.708a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
        </svg>
    ),
    FireStation: () => (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M12.395 2.553a1 1 0 00-1.45-.385c-.345.23-.614.558-.822.88-.214.33-.403.713-.57 1.116-.334.804-.614 1.768-.84 2.734a31.365 31.365 0 00-.613 3.58 2.64 2.64 0 01-.945-1.067c-.328-.68-.398-1.534-.398-2.654A1 1 0 005.05 6.05 6.981 6.981 0 003 11a7 7 0 1011.95-4.95c-.592-.591-.98-.985-1.348-1.467-.363-.476-.724-1.063-1.207-2.03zM12.12 15.12A3 3 0 017 13s.879.5 2.5.5c0-1 .5-4 1.25-4.5.5 1 .786 1.293 1.371 1.879A2.99 2.99 0 0113 13a2.99 2.99 0 01-.879 2.121z" clipRule="evenodd" />
        </svg>
    ),
    University: () => (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 01.788 0l4 1.714c.22.09.349.26.356.257l2.644-1.131a1 1 0 000-1.84l-7-3zM3.5 9.04l4.25 1.822a1 1 0 00.5.133v5.004a1 1 0 00.624.929l2 .5a1 1 0 00.752 0l2-.5A1 1 0 0014.25 16V10.995a1 1 0 00.5-.133l4.25-1.822V13.5a1 1 0 01-2 0V11.91l-4.25 1.821a1 1 0 01-.5.133v3.04l-2-.5v-3.54a1 1 0 00-.5-.133V11.91L3.5 10.089V13.5a1 1 0 11-2 0V9.04z" />
        </svg>
    ),
    School: () => (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.394 2.08a1 1 0 00-.788 0l-7 3a1 1 0 000 1.84L5.25 8.051a.999.999 0 01.356-.257l4-1.714a1 1 0 01.788 0l4 1.714c.22.09.349.26.356.257l2.644-1.131a1 1 0 000-1.84l-7-3zM3.5 9.04l4.25 1.822a1 1 0 00.5.133v5.004a1 1 0 00.624.929l2 .5a1 1 0 00.752 0l2-.5A1 1 0 0014.25 16V10.995a1 1 0 00.5-.133l4.25-1.822V13.5a1 1 0 01-2 0V11.91l-4.25 1.821a1 1 0 01-.5.133v3.04l-2-.5v-3.54a1 1 0 00-.5-.133V11.91L3.5 10.089V13.5a1 1 0 11-2 0V9.04z" />
        </svg>
    ),
    MapMarker: () => (
        <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
            <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
        </svg>
    ),
    Spinner: () => (
        <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle>
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
        </svg>
    )
}

// Sample data for nearby places (in a real app, you'd fetch this from an API)
const SAMPLE_PLACES = {
    hospital: [
        { name: 'City General Hospital', distance: 1.2 },
        { name: 'Community Medical Center', distance: 3.8 }
    ],
    police: [
        { name: 'Central Police Station', distance: 0.8 },
        { name: 'North District Police', distance: 2.5 }
    ],
    fire_station: [
        { name: 'Fire Station #5', distance: 1.7 }
    ],
    university: [
        { name: 'State University', distance: 2.1 },
        { name: 'Technical Institute', distance: 3.9 }
    ],
    school: [
        { name: 'Central High School', distance: 0.5 },
        { name: 'Elementary School #3', distance: 1.8 }
    ]
}

export default function PropertyMap({ latitude, longitude, title }: PropertyMapProps) {
    const { isRTL } = useLanguage()
    const mapRef = useRef<L.Map | null>(null)
    const [mapLoaded, setMapLoaded] = useState(false)
    const [nearbyPlaces, setNearbyPlaces] = useState<NearbyPlace[]>([])
    const [loadingPlaces, setLoadingPlaces] = useState(false)
    const [activeTab, setActiveTab] = useState<'osm' | 'google'>('osm')

    // Get icon component for place type
    const getPlaceIcon = (type: NearbyPlace['type']) => {
        switch (type) {
            case 'hospital': return Icons.Hospital
            case 'police': return Icons.Police
            case 'fire_station': return Icons.FireStation
            case 'university': return Icons.University
            case 'school': return Icons.School
            default: return Icons.MapMarker
        }
    }

    // Get color for place type
    const getPlaceColor = (type: NearbyPlace['type']) => {
        switch (type) {
            case 'hospital': return 'text-red-500'
            case 'police': return 'text-blue-500'
            case 'fire_station': return 'text-orange-500'
            case 'university': return 'text-purple-500'
            case 'school': return 'text-green-500'
            default: return 'text-gray-500'
        }
    }

    // Initialize map
    useEffect(() => {
        if (activeTab === 'osm' && !mapRef.current) {
            const map = L.map('map-container').setView([latitude, longitude], 15)

            L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
                attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            }).addTo(map)

            // Add property marker with custom icon using simple HTML
            const propertyIcon = L.divIcon({
                html: `<div class="relative flex items-center justify-center">
                    <div class="w-8 h-8 bg-teal-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg">
                        ${title.substring(0, 1).toUpperCase()}
                    </div>
                    <div class="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-teal-600"></div>
                </div>`,
                className: 'bg-transparent border-none',
                iconSize: [32, 40],
                iconAnchor: [16, 32]
            })

            L.marker([latitude, longitude], { icon: propertyIcon })
                .addTo(map)
                .bindPopup(`<b>${title}</b>`)
                .openPopup()

            mapRef.current = map
            setMapLoaded(true)

            return () => {
                map.remove()
                mapRef.current = null
            }
        }
    }, [latitude, longitude, title, activeTab])

    // Load nearby places (within 700m)
    useEffect(() => {
        if (mapLoaded && activeTab === 'osm') {
            setLoadingPlaces(true);

            const radius = 700; // 700m in meters
            const overpassUrl = 'https://overpass-api.de/api/interpreter';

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
            out skel qt;`;

            fetch(overpassUrl, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8'
                },
                body: `data=${encodeURIComponent(query)}`
            })
                .then(response => response.json())
                .then(data => {
                    const elements = data.elements as OverpassElement[];

                    const places: NearbyPlace[] = elements
                        .filter(element => element.tags?.name) // Only include named places
                        .map(element => {
                            // Determine the type based on amenity
                            let type: NearbyPlace['type'] = 'school';
                            if (element.tags?.amenity === 'hospital' || element.tags?.amenity === 'clinic' || element.tags?.amenity === 'doctors') {
                                type = 'hospital';
                            } else if (element.tags?.amenity === 'police') {
                                type = 'police';
                            } else if (element.tags?.amenity === 'fire_station') {
                                type = 'fire_station';
                            } else if (element.tags?.amenity === 'university' || element.tags?.amenity === 'college') {
                                type = 'university';
                            }

                            // Calculate distance in km
                            const distance = calculateDistance(
                                latitude,
                                longitude,
                                element.lat,
                                element.lon
                            );

                            return {
                                type,
                                name: element.tags?.name || 'Unnamed',
                                distance,
                                lat: element.lat,
                                lng: element.lon
                            };
                        })
                        .filter(place => place.distance <= 0.7); // Filter for 700m range

                    setNearbyPlaces(places);
                    setLoadingPlaces(false);

                    // Add markers to map
                    if (mapRef.current) {
                        places.forEach(place => {
                            const colorClass = getPlaceColor(place.type);
                            const bgColor = colorClass.includes('red') ? 'bg-red-500' :
                                colorClass.includes('blue') ? 'bg-blue-500' :
                                    colorClass.includes('orange') ? 'bg-orange-500' :
                                        colorClass.includes('purple') ? 'bg-purple-500' :
                                            colorClass.includes('green') ? 'bg-green-500' : 'bg-gray-500'

                            const icon = L.divIcon({
                                html: `<div class="w-6 h-6 ${bgColor} rounded-full flex items-center justify-center text-white shadow-lg">
                            <span class="text-xs font-bold">${place.type.charAt(0).toUpperCase()}</span>
                        </div>`,
                                className: 'bg-transparent border-none',
                                iconSize: [24, 24],
                                iconAnchor: [12, 12]
                            });

                            L.marker([place.lat, place.lng], { icon })
                                .addTo(mapRef.current!)
                                .bindPopup(`<b>${place.name}</b><br>${place.distance.toFixed(1)} km away`)
                        });
                    }
                })
                .catch(error => {
                    console.error('Error fetching nearby places:', error);
                    setLoadingPlaces(false);
                });
        }
    }, [mapLoaded, activeTab, latitude, longitude]);

    // Helper function to calculate distance between coordinates
    function calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
        const R = 6371; // Radius of the earth in km
        const dLat = deg2rad(lat2 - lat1);
        const dLon = deg2rad(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(deg2rad(lat1)) * Math.cos(deg2rad(lat2)) *
            Math.sin(dLon / 2) * Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c; // Distance in km
    }

    function deg2rad(deg: number): number {
        return deg * (Math.PI / 180);
    }

    const handleGoogleMapsClick = () => {
        window.open(`https://www.google.com/maps?q=${latitude},${longitude}`, '_blank')
    }

    const handleOpenStreetMapClick = () => {
        window.open(`https://www.openstreetmap.org/?mlat=${latitude}&mlon=${longitude}#map=15/${latitude}/${longitude}`, '_blank')
    }

    return (
        <div className={`bg-white rounded-xl shadow-md overflow-hidden ${isRTL ? 'text-right' : 'text-left'}`}>
            <div className="p-6 border-b border-gray-100">
                <h3 className="text-xl font-semibold text-gray-900 mb-2">
                    {isRTL ? 'الموقع على الخريطة' : 'Location on Map'}
                </h3>

                <div className="flex border border-gray-200 rounded-lg overflow-hidden w-fit mt-4">
                    <button
                        onClick={() => setActiveTab('osm')}
                        className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'osm' ? 'bg-gray-900 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                    >
                        {isRTL ? 'خريطة مفتوحة المصدر' : 'OpenStreetMap'}
                    </button>
                    <button
                        onClick={() => setActiveTab('google')}
                        className={`px-4 py-2 text-sm font-medium transition-colors ${activeTab === 'google' ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-50'}`}
                    >
                        Google Maps
                    </button>
                </div>
            </div>

            <div className="relative h-96">
                {activeTab === 'google' ? (
                    <iframe
                        src={`https://www.google.com/maps/embed/v1/place?key=AIzaSyBOti4mM-6x9WDnZIjIeyFor35gJJjBWks&q=${latitude},${longitude}&zoom=15`}
                        width="100%"
                        height="100%"
                        style={{ border: 0 }}
                        allowFullScreen
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        title={title}
                        className="w-full h-full"
                    />
                ) : (
                    <div id="map-container" className="w-full h-full"></div>
                )}

                {(!mapLoaded && activeTab === 'osm') && (
                    <div className="absolute inset-0 bg-gray-50 flex items-center justify-center">
                        <div className="text-center text-gray-500">
                            <Icons.Spinner />
                            <p className="mt-3">{isRTL ? 'جاري تحميل الخريطة...' : 'Loading map...'}</p>
                        </div>
                    </div>
                )}
            </div>

            {/* Nearby places section */}
            {activeTab === 'osm' && (
                <div className="p-4 border-t border-gray-100">
                    <h4 className="text-sm font-semibold text-gray-700 mb-3">
                        {isRTL ? 'أماكن قريبة (في نطاق 700 متر)' : 'Nearby places (within 700m)'}
                    </h4>

                    {loadingPlaces ? (
                        <div className="flex justify-center py-4">
                            <Icons.Spinner />
                        </div>
                    ) : nearbyPlaces.length > 0 ? (
                        <div className="space-y-3">
                            {nearbyPlaces
                                .sort((a, b) => a.distance - b.distance)
                                .map((place, index) => {
                                    const IconComponent = getPlaceIcon(place.type)
                                    return (
                                        <div key={index} className="flex items-start p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                                            <div className={`p-2 rounded-lg ${getPlaceColor(place.type)} bg-opacity-10 mr-3`}>
                                                <IconComponent />
                                            </div>
                                            <div className="flex-1">
                                                <p className="text-sm font-medium text-gray-800">
                                                    {place.name}
                                                </p>
                                                <p className="text-xs text-gray-500 mt-1">
                                                    <span className="font-medium">{place.distance.toFixed(1)} km</span> ·
                                                    <span className="capitalize ml-1">{place.type.replace('_', ' ')}</span>
                                                </p>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    ) : (
                        <p className="text-gray-500 text-sm text-center py-4">
                            {isRTL ? 'لا توجد أماكن قريبة' : 'No nearby places found'}
                        </p>
                    )}
                </div>
            )}

            <div className="p-4 bg-gray-50 grid grid-cols-2 gap-3">
                <button
                    onClick={handleOpenStreetMapClick}
                    className="bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm flex items-center justify-center gap-2"
                >
                    <Icons.MapMarker />
                    {isRTL ? 'فتح في OSM' : 'OpenStreetMap'}
                </button>
                <button
                    onClick={handleGoogleMapsClick}
                    className="bg-white border border-gray-300 text-gray-700 py-2 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors text-sm flex items-center justify-center gap-2"
                >
                    <Icons.MapMarker />
                    Google Maps
                </button>
            </div>
        </div>
    )
}