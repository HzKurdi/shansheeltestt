import { Property } from "./property";

export interface SearchFilters {
    countryId?: string;
    countryName?: string;
    provinceId?: string;
    provinceName?: string;
    cityId?: string;
    cityName?: string;
    offerTypeId?: string;
    offerTypeName?: string;
    propertyTypeId?: string;
    propertyTypeName?: string;
    categoryId?: string;
    categoryName?: string;
    styleId?: string;
    styleName?: string;
    bedrooms?: string;
    bathrooms?: string;
    minArea?: string;
    maxArea?: string;
    minPrice?: string;
    maxPrice?: string;
    currencyId?: number;
    currencyName?: string;
    // Missing filters from Flutter implementation
    supplyId?: string;
    supplyName?: string;
    parkingId?: string;
    parkingName?: string;
    rentDurationId?: string;
    rentDurationName?: string;
    propertyArcTypeId?: string;
    propertyArcTypeName?: string;
    measurementUnitId?: string;
    measurementUnitName?: string;
}

export interface SearchState {
    filters: SearchFilters;
    properties: Property[];
    isLoading: boolean;
    isQuickLoading: boolean;
    isHomeLoading: boolean;
    currentLoadingType: string;
}

export type DomainCondition = [string, string, string | number];

export type QuickSearchType = 'apartment' | 'house' | 'buy' | 'rent';

export interface SearchResponse {
    properties: Property[];
    total: number;
    hasMore: boolean;
}

export interface SearchFiltersMap {
    location?: {
        country?: string;
        city?: string;
        province?: string;
    };
    offerType?: string;
    propertyType?: string;
    style?: string;
    specifications?: {
        bedrooms?: number;
        bathrooms?: number;
    };
    area?: {
        min?: number;
        max?: number;
    };
    price?: {
        min?: number;
        max?: number;
    };
}

export interface CountryModel {
    id: string;
    name: string;
}

export interface ProvinceModel {
    id: string;
    name: string;
    countryId: string;
}

export interface CityModel {
    id: string;
    name: string;
    provinceId: string;
}

export interface OfferType {
    id: string;
    name: string;
}

export interface PropertyType {
    id: string;
    name: string;
}

export interface PropertyCategory {
    id: string;
    name: string;
}

export interface PropertyStyle {
    id: string;
    name: string;
}