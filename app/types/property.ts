export interface PropertyImage {
    name: string
    checksum: string
    create_date: string
    write_date: string
    mimetype: string
}

export interface ContactInfo {
    agent_id: number
    name: string
    phone: string | null
    whatsapp_phone: string | null
    email: string | null
    image: {
        name: boolean
        checksum: boolean
        create_date: boolean
        write_date: boolean
        mimetype: boolean
    }
}

export interface Property {
    id: number
    status: string
    name: string
    title: string
    property_type_id: number
    offer_type_id: number
    offer_is_rental: boolean
    rental_duration_id: number | null
    price: number
    currency_id: number
    negotiable: boolean
    country_id: number
    province_id: number
    city_id: number
    area: number
    area_measurement_unit: number
    length: number
    width: number
    style_id: number
    category_id: number
    category_is_residential: boolean
    residential_type_id: number | null
    category_is_agricultural: boolean
    agriculture_type_id: number | null
    floors: number
    bedrooms: number
    bathrooms: number
    water_supply_id: number
    electricity_supply_id: number
    parking_id: number
    description: string
    construction_year: number
    location_lng: number
    location_lat: number
    location_details: string
    contact_info: ContactInfo
    tag_ids: number[]
    images: PropertyImage[]
}

export interface PropertiesResponse {
    properties: Property[]
    total: number
    hasMore: boolean
}