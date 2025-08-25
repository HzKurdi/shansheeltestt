import {
    Country, Province, City, PropertyType, OfferType, Currency,
    PropertyStyle, PropertyCategory, MeasurementUnit, Supply, Parking, RentDuration, PropertyArcType
} from '../../types/commonFields'

async function fetchCommonField<T>(type: string, locale?: string): Promise<T[]> {
    try {
        const searchParams = new URLSearchParams({ type, limit: '100', offset: '0', order: 'id' })
        if (locale) searchParams.append('locale', locale)

        const response = await fetch(`/api/properties?${searchParams}`)
        
        // If we get a 404, return empty array instead of throwing
        if (response.status === 404) {
            console.warn(`Endpoint not found for ${type}, using fallback data`)
            return []
        }
        
        if (!response.ok) {
            console.warn(`HTTP error for ${type}: ${response.status}`)
            return []
        }
        
        const data = await response.json()
        return Array.isArray(data) ? data : []
    } catch (error) {
        console.warn(`Error fetching ${type}:`, error)
        return []
    }
}

export async function fetchCountries(locale?: string): Promise<Country[]> {
    return fetchCommonField<Country>('countries', locale)
}

export async function fetchProvinces(locale?: string): Promise<Province[]> {
    return fetchCommonField<Province>('provinces', locale)
}

export async function fetchCities(locale?: string): Promise<City[]> {
    return fetchCommonField<City>('cities', locale)
}

export async function fetchPropertyTypes(locale?: string): Promise<PropertyType[]> {
    return fetchCommonField<PropertyType>('propertyTypes', locale)
}

export async function fetchOfferTypes(locale?: string): Promise<OfferType[]> {
    return fetchCommonField<OfferType>('offerTypes', locale)
}

export async function fetchCurrencies(locale?: string): Promise<Currency[]> {
    return fetchCommonField<Currency>('currency', locale)
}

export async function fetchPropertyStyles(locale?: string): Promise<PropertyStyle[]> {
    return fetchCommonField<PropertyStyle>('property-style', locale)
}

export async function fetchPropertyCategories(locale?: string): Promise<PropertyCategory[]> {
    return fetchCommonField<PropertyCategory>('property-category', locale)
}

export async function fetchMeasurementUnits(locale?: string): Promise<MeasurementUnit[]> {
    return fetchCommonField<MeasurementUnit>('area-measurement-unit', locale)
}

export async function fetchSupplies(locale?: string): Promise<Supply[]> {
    return fetchCommonField<Supply>('supply', locale)
}

export async function fetchParking(locale?: string): Promise<Parking[]> {
    return fetchCommonField<Parking>('parking', locale)
}

export async function fetchRentDuration(locale?: string): Promise<RentDuration[]> {
    return fetchCommonField<RentDuration>('rent-duration', locale)
}

export async function fetchPropertyArcTypes(locale?: string): Promise<PropertyArcType[]> {
    return fetchCommonField<PropertyArcType>('property-residential-type', locale)
}