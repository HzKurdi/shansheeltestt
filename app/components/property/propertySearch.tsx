'use client'


import React, { useState } from 'react';
import { usePropertySearch } from '../../hooks/searchHook';
import { useCommonFields } from '../../hooks/useCommonFields';
import { useLanguage } from '../../contexts/LanguageContext';

export default function PropertySearchPage() {
    const { isRTL } = useLanguage();
    const {
        searchState,
        searchProperties,
        quickSearch,
        updateFilter,
        clearFilters,
        generateSearchTerm
    } = usePropertySearch();

    const {
        countries,
        provinces,
        cities,
        propertyTypes,
        offerTypes,
        currencies,
        propertyStyles,
        propertyCategories,
        isLoading: fieldsLoading
    } = useCommonFields();

    const [showAdvanced, setShowAdvanced] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        try {
            await searchProperties();
        } catch (error) {
            console.error('Search failed:', error);
        }
    };

    const handleQuickSearch = async (type: 'apartment' | 'house' | 'buy' | 'rent') => {
        try {
            await quickSearch(type);
        } catch (error) {
            console.error('Quick search failed:', error);
        }
    };

    const filteredProvinces = provinces.filter(province =>
        searchState.filters.countryId ?
            province.country_id === parseInt(searchState.filters.countryId) :
            true
    );

    const filteredCities = cities.filter(city =>
        searchState.filters.provinceId ?
            city.province_id === parseInt(searchState.filters.provinceId) :
            true
    );

    return (
        <div className={`max-w-4xl mx-auto p-6 bg-white rounded-lg shadow-lg ${isRTL ? 'text-right' : 'text-left'}`}>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">
                {isRTL ? 'ابحث عن العقار المثالي' : 'Find Your Perfect Property'}
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                <button
                    onClick={() => handleQuickSearch('apartment')}
                    disabled={searchState.isQuickLoading && searchState.currentLoadingType === 'apartment'}
                    className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center"
                >
                    {searchState.isQuickLoading && searchState.currentLoadingType === 'apartment' ? (
                        <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                    ) : (
                        isRTL ? 'شقق' : 'Apartments'
                    )}
                </button>

                <button
                    onClick={() => handleQuickSearch('house')}
                    disabled={searchState.isQuickLoading && searchState.currentLoadingType === 'house'}
                    className="bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center"
                >
                    {searchState.isQuickLoading && searchState.currentLoadingType === 'house' ? (
                        <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                    ) : (
                        isRTL ? 'منازل' : 'Houses'
                    )}
                </button>

                <button
                    onClick={() => handleQuickSearch('buy')}
                    disabled={searchState.isQuickLoading && searchState.currentLoadingType === 'buy'}
                    className="bg-purple-600 hover:bg-purple-700 disabled:bg-purple-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center"
                >
                    {searchState.isQuickLoading && searchState.currentLoadingType === 'buy' ? (
                        <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                    ) : (
                        isRTL ? 'للبيع' : 'For Sale'
                    )}
                </button>

                <button
                    onClick={() => handleQuickSearch('rent')}
                    disabled={searchState.isQuickLoading && searchState.currentLoadingType === 'rent'}
                    className="bg-orange-600 hover:bg-orange-700 disabled:bg-orange-400 text-white py-3 px-4 rounded-lg font-medium transition-colors flex items-center justify-center"
                >
                    {searchState.isQuickLoading && searchState.currentLoadingType === 'rent' ? (
                        <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                    ) : (
                        isRTL ? 'للإيجار' : 'For Rent'
                    )}
                </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {isRTL ? 'البلد' : 'Country'}
                        </label>
                        <select
                            value={searchState.filters.countryId || ''}
                            onChange={(e) => {
                                const country = countries.find(c => c.id === parseInt(e.target.value));
                                updateFilter('countryId', e.target.value);
                                updateFilter('countryName', country?.name || '');
                                updateFilter('provinceId', '');
                                updateFilter('provinceName', '');
                                updateFilter('cityId', '');
                                updateFilter('cityName', '');
                            }}
                            disabled={fieldsLoading}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">{isRTL ? 'اختر البلد' : 'Select Country'}</option>
                            {countries.map(country => (
                                <option key={country.id} value={country.id}>{country.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {isRTL ? 'المحافظة' : 'Province'}
                        </label>
                        <select
                            value={searchState.filters.provinceId || ''}
                            onChange={(e) => {
                                const province = filteredProvinces.find(p => p.id === parseInt(e.target.value));
                                updateFilter('provinceId', e.target.value);
                                updateFilter('provinceName', province?.name || '');
                                updateFilter('cityId', '');
                                updateFilter('cityName', '');
                            }}
                            disabled={fieldsLoading || !searchState.filters.countryId}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                        >
                            <option value="">{isRTL ? 'اختر المحافظة' : 'Select Province'}</option>
                            {filteredProvinces.map(province => (
                                <option key={province.id} value={province.id}>{province.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {isRTL ? 'المدينة' : 'City'}
                        </label>
                        <select
                            value={searchState.filters.cityId || ''}
                            onChange={(e) => {
                                const city = filteredCities.find(c => c.id === parseInt(e.target.value));
                                updateFilter('cityId', e.target.value);
                                updateFilter('cityName', city?.name || '');
                            }}
                            disabled={fieldsLoading || !searchState.filters.provinceId}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100"
                        >
                            <option value="">{isRTL ? 'اختر المدينة' : 'Select City'}</option>
                            {filteredCities.map(city => (
                                <option key={city.id} value={city.id}>{city.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {isRTL ? 'نوع العرض' : 'Offer Type'}
                        </label>
                        <select
                            value={searchState.filters.offerTypeId || ''}
                            onChange={(e) => {
                                const offer = offerTypes.find(o => o.id === parseInt(e.target.value));
                                updateFilter('offerTypeId', e.target.value);
                                updateFilter('offerTypeName', offer?.name || '');
                            }}
                            disabled={fieldsLoading}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">{isRTL ? 'بيع أو إيجار' : 'Buy or Rent'}</option>
                            {offerTypes.map(offer => (
                                <option key={offer.id} value={offer.id}>{offer.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {isRTL ? 'نوع العقار' : 'Property Type'}
                        </label>
                        <select
                            value={searchState.filters.propertyTypeId || ''}
                            onChange={(e) => {
                                const type = propertyTypes.find(t => t.id === parseInt(e.target.value));
                                updateFilter('propertyTypeId', e.target.value);
                                updateFilter('propertyTypeName', type?.name || '');
                            }}
                            disabled={fieldsLoading}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">{isRTL ? 'نوع العقار' : 'Property Type'}</option>
                            {propertyTypes.map(type => (
                                <option key={type.id} value={type.id}>{type.name}</option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                            {isRTL ? 'فئة العقار' : 'Category'}
                        </label>
                        <select
                            value={searchState.filters.categoryId || ''}
                            onChange={(e) => {
                                const category = propertyCategories.find(c => c.id === parseInt(e.target.value));
                                updateFilter('categoryId', e.target.value);
                                updateFilter('categoryName', category?.name || '');
                            }}
                            disabled={fieldsLoading}
                            className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">{isRTL ? 'فئة العقار' : 'Property Category'}</option>
                            {propertyCategories.map(category => (
                                <option key={category.id} value={category.id}>{category.name}</option>
                            ))}
                        </select>
                    </div>
                </div>

                <div className="flex justify-center">
                    <button
                        type="button"
                        onClick={() => setShowAdvanced(!showAdvanced)}
                        className="text-blue-600 hover:text-blue-800 font-medium flex items-center gap-2"
                    >
                        {showAdvanced ? (isRTL ? 'إخفاء' : 'Hide') : (isRTL ? 'إظهار' : 'Show')} {isRTL ? 'الفلاتر المتقدمة' : 'Advanced Filters'}
                        <svg className={`w-4 h-4 transition-transform ${showAdvanced ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                    </button>
                </div>

                {showAdvanced && (
                    <div className="space-y-4 bg-gray-50 p-6 rounded-lg">
                        <h3 className="text-lg font-medium text-gray-900 mb-4">
                            {isRTL ? 'الفلاتر المتقدمة' : 'Advanced Filters'}
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {isRTL ? 'طراز العقار' : 'Property Style'}
                                </label>
                                <select
                                    value={searchState.filters.styleId || ''}
                                    onChange={(e) => {
                                        const style = propertyStyles.find(s => s.id === parseInt(e.target.value));
                                        updateFilter('styleId', e.target.value);
                                        updateFilter('styleName', style?.name || '');
                                    }}
                                    disabled={fieldsLoading}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="">{isRTL ? 'طراز العقار' : 'Property Style'}</option>
                                    {propertyStyles.map(style => (
                                        <option key={style.id} value={style.id}>{style.name}</option>
                                    ))}
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {isRTL ? 'العملة' : 'Currency'}
                                </label>
                                <select
                                    value={searchState.filters.currencyId || ''}
                                    onChange={(e) => {
                                        const currency = currencies.find(c => c.id === parseInt(e.target.value));
                                        updateFilter('currencyId', parseInt(e.target.value));
                                        updateFilter('currencyName', currency?.name || '');
                                    }}
                                    disabled={fieldsLoading}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="">{isRTL ? 'العملة' : 'Currency'}</option>
                                    {currencies.map(currency => (
                                        <option key={currency.id} value={currency.id}>{currency.name}</option>
                                    ))}
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {isRTL ? 'غرف النوم' : 'Bedrooms'}
                                </label>
                                <select
                                    value={searchState.filters.bedrooms || ''}
                                    onChange={(e) => updateFilter('bedrooms', e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="">{isRTL ? 'أي عدد' : 'Any'}</option>
                                    <option value="1">{isRTL ? 'غرفة نوم واحدة' : '1 Bedroom'}</option>
                                    <option value="2">{isRTL ? 'غرفتا نوم' : '2 Bedrooms'}</option>
                                    <option value="3">{isRTL ? '3 غرف نوم' : '3 Bedrooms'}</option>
                                    <option value="4">{isRTL ? '4+ غرف نوم' : '4+ Bedrooms'}</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {isRTL ? 'الحمامات' : 'Bathrooms'}
                                </label>
                                <select
                                    value={searchState.filters.bathrooms || ''}
                                    onChange={(e) => updateFilter('bathrooms', e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                >
                                    <option value="">{isRTL ? 'أي عدد' : 'Any'}</option>
                                    <option value="1">{isRTL ? 'حمام واحد' : '1 Bathroom'}</option>
                                    <option value="2">{isRTL ? 'حمامان' : '2 Bathrooms'}</option>
                                    <option value="3">{isRTL ? '3+ حمامات' : '3+ Bathrooms'}</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {isRTL ? 'أقل سعر' : 'Min Price'}
                                </label>
                                <input
                                    type="number"
                                    placeholder={isRTL ? 'أقل سعر' : 'Minimum price'}
                                    value={searchState.filters.minPrice || ''}
                                    onChange={(e) => updateFilter('minPrice', e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {isRTL ? 'أعلى سعر' : 'Max Price'}
                                </label>
                                <input
                                    type="number"
                                    placeholder={isRTL ? 'أعلى سعر' : 'Maximum price'}
                                    value={searchState.filters.maxPrice || ''}
                                    onChange={(e) => updateFilter('maxPrice', e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {isRTL ? 'أقل مساحة (م²)' : 'Min Area (sqm)'}
                                </label>
                                <input
                                    type="number"
                                    placeholder={isRTL ? 'أقل مساحة' : 'Minimum area'}
                                    value={searchState.filters.minArea || ''}
                                    onChange={(e) => updateFilter('minArea', e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-2">
                                    {isRTL ? 'أعلى مساحة (م²)' : 'Max Area (sqm)'}
                                </label>
                                <input
                                    type="number"
                                    placeholder={isRTL ? 'أعلى مساحة' : 'Maximum area'}
                                    value={searchState.filters.maxArea || ''}
                                    onChange={(e) => updateFilter('maxArea', e.target.value)}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
                    <div className="flex gap-4">
                        <button
                            type="submit"
                            disabled={searchState.isLoading}
                            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-3 px-8 rounded-lg font-medium transition-colors flex items-center gap-2"
                        >
                            {searchState.isLoading ? (
                                <>
                                    <div className="animate-spin h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
                                    {isRTL ? 'جاري البحث...' : 'Searching...'}
                                </>
                            ) : (
                                <>
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                    {isRTL ? 'البحث عن العقارات' : 'Search Properties'}
                                </>
                            )}
                        </button>

                        <button
                            type="button"
                            onClick={clearFilters}
                            className="bg-gray-200 hover:bg-gray-300 text-gray-700 py-3 px-6 rounded-lg font-medium transition-colors"
                        >
                            {isRTL ? 'مسح الفلاتر' : 'Clear Filters'}
                        </button>
                    </div>

                    {Object.keys(searchState.filters).length > 0 && (
                        <div className="text-sm text-gray-600">
                            <span className="font-medium">{isRTL ? 'البحث الحالي:' : 'Current search:'}</span> {generateSearchTerm()}
                        </div>
                    )}
                </div>

                {searchState.properties.length > 0 && (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                        <div className="flex items-center gap-2 text-green-800">
                            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            <span className="font-medium">
                                {isRTL ? `تم العثور على ${searchState.properties.length} عقار يطابق معاييرك` : `Found ${searchState.properties.length} properties matching your criteria`}
                            </span>
                        </div>
                    </div>
                )}
            </form>
        </div>
    );
}