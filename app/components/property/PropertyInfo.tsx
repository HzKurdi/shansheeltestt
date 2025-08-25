'use client'

import { Property } from '../../types/property'
import { useCommonFields } from '../../hooks/useCommonFields'
import { useLanguage } from '../../contexts/LanguageContext'

interface PropertyInfoProps {
    property: Property
}

export default function PropertyInfo({ property }: PropertyInfoProps) {
    const { getFieldName } = useCommonFields()
    const { isRTL } = useLanguage()

    const cityName = getFieldName(property.city_id, 'city')
    const provinceName = getFieldName(property.province_id, 'province')
    const countryName = getFieldName(property.country_id, 'country')
    const propertyTypeName = getFieldName(property.property_type_id, 'propertytype')
    const offerTypeName = getFieldName(property.offer_type_id, 'offertype')
    const currencyName = getFieldName(property.currency_id, 'currency')

    const formatPrice = (price: number) => {
        return new Intl.NumberFormat(isRTL ? 'ar-IQ' : 'en-US').format(price)
    }

    const infoItems = [
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            ),
            label: isRTL ? 'نوع العقار' : 'Property Type',
            value: propertyTypeName
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            label: isRTL ? 'الموقع' : 'Location',
            value: `${cityName}, ${provinceName}, ${countryName}`
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
            ),
            label: isRTL ? 'المساحة' : 'Area',
            value: `${property.area} ${isRTL ? 'م²' : 'm²'}`
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2H5a2 2 0 00-2-2z" />
                </svg>
            ),
            label: isRTL ? 'غرف النوم' : 'Bedrooms',
            value: property.bedrooms.toString()
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 14v3m4-3v3m4-3v3M3 21h18M3 10h18M3 7l9-4 9 4M4 10v11M20 10v11" />
                </svg>
            ),
            label: isRTL ? 'الحمامات' : 'Bathrooms',
            value: property.bathrooms.toString()
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                </svg>
            ),
            label: isRTL ? 'الطوابق' : 'Floors',
            value: property.floors.toString()
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
            ),
            label: isRTL ? 'سنة البناء' : 'Construction Year',
            value: property.construction_year.toString()
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
            ),
            label: isRTL ? 'نوع العرض' : 'Offer Type',
            value: offerTypeName
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            label: isRTL ? 'العملة' : 'Currency',
            value: currencyName
        },
        {
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
            ),
            label: isRTL ? 'الحالة' : 'Status',
            value: property.status
        }
    ]

    if (property.length && property.width) {
        infoItems.push({
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                </svg>
            ),
            label: isRTL ? 'الأبعاد' : 'Dimensions',
            value: `${property.length} × ${property.width} ${isRTL ? 'م' : 'm'}`
        })
    }

    // Add location details if available
    if (property.location_details) {
        infoItems.push({
            icon: (
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
            ),
            label: isRTL ? 'تفاصيل الموقع' : 'Location Details',
            value: property.location_details
        })
    }

    return (
        <div className={`space-y-6 ${isRTL ? 'text-right' : 'text-left'}`}>
            {/* Price and Title */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <div className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-start justify-between mb-4`}>
                    <div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">{property.title}</h1>

                    </div>
                    <div className={`${isRTL ? 'text-left' : 'text-right'}`}>
                        <div className="text-3xl font-bold text-green-600">
                            {formatPrice(property.price)} {currencyName}
                        </div>
                        <div className="text-sm text-gray-500">
                            {offerTypeName}
                            {property.negotiable && (
                                <span className="ml-2 bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs">
                                    {isRTL ? 'قابل للتفاوض' : 'Negotiable'}
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Property Details */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                    {isRTL ? 'تفاصيل العقار' : 'Property Details'}
                </h2>
                
                {/* Basic Info Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {infoItems.slice(0, 6).map((item, index) => (
                        <div key={index} className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-center p-4 bg-gradient-to-r from-gray-50 to-gray-100 rounded-xl border border-gray-200 hover:border-green-300 transition-all duration-200`}>
                            <div className={`w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center ${isRTL ? 'ml-3' : 'mr-3'}`}>
                                <div className="text-green-600">
                                    {item.icon}
                                </div>
                            </div>
                            <div>
                                <div className="text-xs text-gray-500 font-medium uppercase tracking-wide">{item.label}</div>
                                <div className="font-bold text-gray-900 text-lg">{item.value}</div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Additional Details */}
                {infoItems.length > 6 && (
                    <div className="border-t border-gray-200 pt-6">
                        <h3 className="text-lg font-semibold text-gray-800 mb-4">
                            {isRTL ? 'تفاصيل إضافية' : 'Additional Details'}
                        </h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {infoItems.slice(6).map((item, index) => (
                                <div key={index} className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-center p-3 bg-blue-50 rounded-lg border border-blue-200`}>
                                    <div className={`w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center ${isRTL ? 'ml-3' : 'mr-3'}`}>
                                        <div className="text-blue-600">
                                            {item.icon}
                                        </div>
                                    </div>
                                    <div>
                                        <div className="text-xs text-blue-600 font-medium">{item.label}</div>
                                        <div className="font-semibold text-gray-900">{item.value}</div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Description */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {isRTL ? 'الوصف' : 'Description'}
                </h2>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap">
                    {property.description}
                </p>
            </div>

            {/* Contact Information */}
            <div className="bg-white rounded-2xl shadow-lg p-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                    {isRTL ? 'معلومات التواصل' : 'Contact Information'}
                </h2>
                <div className="space-y-4">
                    <div className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-center p-4 bg-gray-50 rounded-xl`}>
                        <div className={`w-12 h-12 bg-green-100 rounded-full flex items-center justify-center ${isRTL ? 'ml-4' : 'mr-4'}`}>
                            <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                            </svg>
                        </div>
                        <div>
                            <div className="text-sm text-gray-500 mb-1">
                                {isRTL ? 'اسم الوكيل' : 'Agent Name'}
                            </div>
                            <div className="font-bold text-black text-lg">{property.contact_info.name}</div>
                        </div>
                    </div>
                    
                    {property.contact_info.phone && (
                        <div className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-center p-4 bg-gray-50 rounded-xl`}>
                            <div className={`w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center ${isRTL ? 'ml-4' : 'mr-4'}`}>
                                <svg className="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                                </svg>
                            </div>
                            <div>
                                <div className="text-sm text-gray-500 mb-1">
                                    {isRTL ? 'رقم الهاتف' : 'Phone Number'}
                                </div>
                                <a href={`tel:${property.contact_info.phone}`} className="font-bold text-black text-lg hover:text-blue-600 transition-colors">
                                    {property.contact_info.phone}
                                </a>
                            </div>
                        </div>
                    )}
                    
                    {property.contact_info.email && (
                        <div className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-center p-4 bg-gray-50 rounded-xl`}>
                            <div className={`w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center ${isRTL ? 'ml-4' : 'mr-4'}`}>
                                <svg className="w-6 h-6 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                                </svg>
                            </div>
                            <div>
                                <div className="text-sm text-gray-500 mb-1">
                                    {isRTL ? 'البريد الإلكتروني' : 'Email'}
                                </div>
                                <a href={`mailto:${property.contact_info.email}`} className="font-bold text-black text-lg hover:text-purple-600 transition-colors">
                                    {property.contact_info.email}
                                </a>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    )
}