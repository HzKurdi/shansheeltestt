export interface Country {
    id: number
    sequence: number
    name: string
    province_ids: number[]
}

export interface Province {
    id: number
    sequence: number
    name: string
    country_id: number
    city_ids: number[]
}

export interface City {
    id: number
    sequence: number
    name: string
    province_id: number
}

export interface PropertyType {
    id: number
    sequence: number
    name: string
}

export interface OfferType {
    id: number
    sequence: number
    name: string
}

export interface Currency {
    id: number
    name: string
}

export interface PropertyStyle {
    id: number
    sequence: number
    name: string
}

export interface PropertyCategory {
    id: number
    sequence: number
    name: string
}

export interface MeasurementUnit {
    id: number
    sequence: number
    name: string
}

export interface Supply {
    id: number
    sequence: number
    name: string
}

export interface WaterSupply {
    id: number
    sequence: number
    name: string
}

export interface ElectricitySupply {
    id: number
    sequence: number
    name: string
}

export interface Parking {
    id: number
    sequence: number
    name: string
}

export interface RentDuration {
    id: number
    sequence: number
    name: string
}

export interface PropertyArcType {
    id: number
    sequence: number
    name: string
}

export interface ResidentialType {
    id: number
    sequence: number
    name: string
}

export interface AgricultureType {
    id: number
    sequence: number
    name: string
}

export interface CommonFields {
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
    waterSupplies: WaterSupply[]
    electricitySupplies: ElectricitySupply[]
    parking: Parking[]
    rentDurations: RentDuration[]
    propertyArcTypes: PropertyArcType[]
    residentialTypes: ResidentialType[]
    agricultureTypes: AgricultureType[]
}