'use client'

import React, { createContext, useContext, useState, ReactNode } from 'react';
import { Property } from '../types/property';
import { SearchFilters, SearchState } from '../types/propertySearch';

interface SearchContextType {
    searchState: SearchState;
    updateSearchState: (newState: Partial<SearchState>) => void;
    setProperties: (properties: Property[]) => void;
    setFilters: (filters: SearchFilters) => void;
    clearSearch: () => void;
}

const SearchContext = createContext<SearchContextType | undefined>(undefined);

const initialState: SearchState = {
    filters: {},
    properties: [],
    isLoading: false,
    isQuickLoading: false,
    isHomeLoading: false,
    currentLoadingType: ''
};

export function SearchProvider({ children }: { children: ReactNode }) {
    const [searchState, setSearchState] = useState<SearchState>(initialState);

    const updateSearchState = (newState: Partial<SearchState>) => {
        setSearchState(prev => ({ ...prev, ...newState }));
    };

    const setProperties = (properties: Property[]) => {
        setSearchState(prev => ({ ...prev, properties }));
    };

    const setFilters = (filters: SearchFilters) => {
        setSearchState(prev => ({ ...prev, filters }));
    };

    const clearSearch = () => {
        setSearchState(initialState);
    };

    return (
        <SearchContext.Provider value={{
            searchState,
            updateSearchState,
            setProperties,
            setFilters,
            clearSearch
        }}>
            {children}
        </SearchContext.Provider>
    );
}

export function useSearchContext() {
    const context = useContext(SearchContext);
    if (context === undefined) {
        throw new Error('useSearchContext must be used within a SearchProvider');
    }
    return context;
}