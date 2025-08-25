import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { Property } from '../types/property';
import { SearchFilters, DomainCondition, QuickSearchType, SearchFiltersMap } from '../types/propertySearch';
import { useSearchContext } from '../contexts/SearchContext';

export const usePropertySearch = () => {
    const router = useRouter();
    const { searchState, updateSearchState, setProperties, setFilters } = useSearchContext();

    // Helper function to convert array format to Odoo tuple format
    const convertToOdooDomain = useCallback((conditions: any[]): string => {
        // Convert [["field", "=", value], ["field2", "=", value2]] to [("field", "=", value), ("field2", "=", value2)]
        const jsonString = JSON.stringify(conditions);

        // Replace inner arrays with tuples: ["field", "=", value] -> ("field", "=", value)
        const withTuples = jsonString.replace(/\[([^\[\]]*?)\]/g, '($1)');

        return withTuples;
    }, []);

    // Build domain conditions from filters
    const buildDomainConditions = useCallback((filters: SearchFilters): DomainCondition[] => {
        const conditions: DomainCondition[] = [];

        if (filters.offerTypeId) {
            conditions.push(['offer_type_id', '=', parseInt(filters.offerTypeId)]);
        }
        if (filters.styleId) {
            conditions.push(['style_id', '=', parseInt(filters.styleId)]);
        }
        if (filters.categoryId) {
            conditions.push(['category_id', '=', parseInt(filters.categoryId)]);
        }
        if (filters.countryId) {
            conditions.push(['country_id', '=', parseInt(filters.countryId)]);
        }
        if (filters.cityId) {
            conditions.push(['city_id', '=', parseInt(filters.cityId)]);
        }
        if (filters.provinceId) {
            conditions.push(['province_id', '=', parseInt(filters.provinceId)]);
        }
        if (filters.bedrooms) {
            conditions.push(['bedrooms', '=', parseInt(filters.bedrooms)]);
        }
        if (filters.bathrooms) {
            conditions.push(['bathrooms', '=', parseInt(filters.bathrooms)]);
        }
        if (filters.minArea) {
            conditions.push(['area', '>=', parseFloat(filters.minArea)]);
        }
        if (filters.maxArea) {
            conditions.push(['area', '<=', parseFloat(filters.maxArea)]);
        }
        if (filters.minPrice) {
            conditions.push(['price', '>=', parseFloat(filters.minPrice)]);
        }
        if (filters.maxPrice) {
            conditions.push(['price', '<=', parseFloat(filters.maxPrice)]);
        }
        // Missing filters from Flutter implementation
        if (filters.propertyTypeId) {
            conditions.push(['property_type_id', '=', parseInt(filters.propertyTypeId)]);
        }
        if (filters.supplyId) {
            conditions.push(['supply_id', '=', parseInt(filters.supplyId)]);
        }
        if (filters.parkingId) {
            conditions.push(['parking_id', '=', parseInt(filters.parkingId)]);
        }
        if (filters.rentDurationId) {
            conditions.push(['rent_duration_id', '=', parseInt(filters.rentDurationId)]);
        }
        if (filters.propertyArcTypeId) {
            conditions.push(['property_arc_type_id', '=', parseInt(filters.propertyArcTypeId)]);
        }
        if (filters.measurementUnitId) {
            conditions.push(['measurement_unit_id', '=', parseInt(filters.measurementUnitId)]);
        }
        if (filters.currencyId) {
            conditions.push(['currency_id', '=', filters.currencyId]);
        }

        return conditions;
    }, []);

    const searchProperties = useCallback(async (customFilters?: SearchFilters) => {
        const filtersToUse = customFilters || searchState.filters;
        updateSearchState({ isLoading: true });

        try {
            const conditions = buildDomainConditions(filtersToUse);
            const domain = convertToOdooDomain(conditions);

            const response = await fetch('/api/search-properties', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    domain,
                    limit: 50,
                    offset: 0,
                    order: 'id'
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            const properties: Property[] = Array.isArray(data) ? data : (data.data || data.properties || []);

            // Update context state with properties and filters
            updateSearchState({
                properties,
                filters: filtersToUse,
                isLoading: false
            });

            router.push('/search-results');
            return properties;
        } catch (error) {
            updateSearchState({
                properties: [],
                isLoading: false
            });
            throw error;
        }
    }, [searchState.filters, buildDomainConditions, convertToOdooDomain, updateSearchState, router]);

    const quickSearch = useCallback(async (type: QuickSearchType) => {
        updateSearchState({
            isQuickLoading: true,
            currentLoadingType: type
        });

        try {
            const conditions: DomainCondition[] = [];
            let filtersMap: Partial<SearchFilters> = {};

            switch (type) {
                case 'apartment':
                    conditions.push(['property_type_id', '=', 2]);
                    filtersMap = { propertyTypeId: '2', propertyTypeName: 'Apartment' };
                    break;
                case 'house':
                    conditions.push(['property_type_id', '=', 1]);
                    filtersMap = { propertyTypeId: '1', propertyTypeName: 'House' };
                    break;
                case 'buy':
                    conditions.push(['offer_type_id', '=', 1]);
                    filtersMap = { offerTypeId: '1', offerTypeName: 'Buy' };
                    break;
                case 'rent':
                    conditions.push(['offer_type_id', '=', 2]);
                    filtersMap = { offerTypeId: '2', offerTypeName: 'Rent' };
                    break;
            }

            const domain = convertToOdooDomain(conditions);

            const response = await fetch('/api/search-properties', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    domain,
                    limit: 50,
                    offset: 0,
                    order: 'id'
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            const properties: Property[] = Array.isArray(data) ? data : (data.data || []);

            // Update context state with properties and filters
            updateSearchState({
                properties,
                filters: { ...searchState.filters, ...filtersMap },
                isQuickLoading: false,
                currentLoadingType: ''
            });

            router.push('/search-results');
            return properties;
        } catch (error) {
            updateSearchState({
                isQuickLoading: false,
                currentLoadingType: ''
            });
            throw error;
        }
    }, [convertToOdooDomain, updateSearchState, searchState.filters, router]);

    const searchWithDomain = useCallback(async (domain: string) => {
        updateSearchState({ isLoading: true });

        try {
            const response = await fetch('/api/search-properties', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    domain,
                    limit: 50,
                    offset: 0,
                    order: 'id'
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            const properties: Property[] = Array.isArray(data) ? data : (data.data || []);

            setProperties(properties);
            updateSearchState({ isLoading: false });
            router.push('/search-results');

            return properties;
        } catch (error) {
            updateSearchState({ isLoading: false });
            throw error;
        }
    }, [setProperties, updateSearchState, router]);

    const filterByResidentialType = useCallback(async (residentialTypeId: number) => {
        updateSearchState({ isHomeLoading: true });

        try {
            const conditions: DomainCondition[] = [
                ['residential_type_id', '=', residentialTypeId]
            ];
            const domain = convertToOdooDomain(conditions);

            const response = await fetch('/api/search-properties', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    domain,
                    limit: 80,
                    offset: 0,
                    order: 'id'
                })
            });

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            const properties: Property[] = Array.isArray(data) ? data : (data.data || []);

            setProperties(properties);
            updateSearchState({ isHomeLoading: false });

            return properties;
        } catch (error) {
            updateSearchState({ isHomeLoading: false });
            throw error;
        }
    }, [convertToOdooDomain, setProperties, updateSearchState]);

    const updateFilter = useCallback((key: keyof SearchFilters, value: string | number) => {
        const newFilters = {
            ...searchState.filters,
            [key]: value
        };

        // Use setFilters directly
        setFilters(newFilters);
    }, [searchState.filters, setFilters]);

    // Also fix clearFilters to be consistent:
    const clearFilters = useCallback(() => {
        updateSearchState({
            filters: {}
        });
        // Also clear the properties to reset the search results
        setProperties([]);
    }, [updateSearchState, setProperties]);

    const generateSearchTerm = useCallback((): string => {
        const { filters } = searchState;
        const terms: string[] = [];

        if (filters.categoryName) terms.push(filters.categoryName);
        if (filters.offerTypeName) terms.push(filters.offerTypeName);

        if (filters.provinceName) {
            terms.push(filters.provinceName);
        } else if (filters.cityName) {
            terms.push(filters.cityName);
        } else if (filters.countryName) {
            terms.push(filters.countryName);
        }

        if (filters.bedrooms) {
            terms.push(`${filters.bedrooms} BR`);
        }

        return terms.length > 0 ? terms.join(", ") : "Property Search";
    }, [searchState.filters]);

    const createFiltersMap = useCallback((): SearchFiltersMap => {
        const { filters } = searchState;
        const filtersMap: SearchFiltersMap = {};

        const location: Record<string, string> = {};
        if (filters.countryName) location.country = filters.countryName;
        if (filters.cityName) location.city = filters.cityName;
        if (filters.provinceName) location.province = filters.provinceName;
        if (Object.keys(location).length > 0) filtersMap.location = location;

        if (filters.offerTypeName) filtersMap.offerType = filters.offerTypeName;
        if (filters.categoryName) filtersMap.propertyType = filters.categoryName;
        if (filters.styleName) filtersMap.style = filters.styleName;

        const specs: Record<string, number> = {};
        if (filters.bedrooms) specs.bedrooms = parseInt(filters.bedrooms);
        if (filters.bathrooms) specs.bathrooms = parseInt(filters.bathrooms);
        if (Object.keys(specs).length > 0) filtersMap.specifications = specs;

        if (filters.minArea || filters.maxArea) {
            const area: Record<string, number> = {};
            if (filters.minArea) area.min = parseFloat(filters.minArea);
            if (filters.maxArea) area.max = parseFloat(filters.maxArea);
            filtersMap.area = area;
        }

        if (filters.minPrice || filters.maxPrice) {
            const price: Record<string, number> = {};
            if (filters.minPrice) price.min = parseFloat(filters.minPrice);
            if (filters.maxPrice) price.max = parseFloat(filters.maxPrice);
            filtersMap.price = price;
        }

        return filtersMap;
    }, [searchState.filters]);

    return {
        searchState,
        searchProperties,
        quickSearch,
        searchWithDomain,
        filterByResidentialType,
        updateFilter,
        clearFilters,
        generateSearchTerm,
        createFiltersMap,
        buildDomainConditions,
        setFilters,
        setProperties
    };
};