'use client'

import { useLanguage } from '../contexts/LanguageContext'

export default function ServicesPage() {
    const { t, isRTL } = useLanguage()

    return (
        <div className={`min-h-screen bg-gray-50 pt-20 ${isRTL ? 'text-right' : 'text-left'}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                {/* Header Section */}
                <div className={`text-center mb-16 ${isRTL ? 'rtl' : ''}`}>
                    <h1 className={`text-4xl md:text-5xl font-bold text-gray-900 mb-6 ${isRTL ? 'font-arabic' : 'font-brand'}`}>
                        {t.services.title}
                    </h1>
                    <p className={`text-xl text-gray-600 max-w-3xl mx-auto ${isRTL ? 'font-arabic' : 'font-english'}`}>
                        {t.services.subtitle}
                    </p>
                </div>

                {/* Services Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {/* Property Sales */}
                    <div className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${isRTL ? 'rtl' : ''}`}>
                        <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center mb-6">
                            <span className="text-2xl">🏠</span>
                        </div>
                        <h3 className={`text-xl font-bold text-gray-900 mb-4 ${isRTL ? 'font-arabic' : 'font-brand'}`}>
                            {t.services.propertySales.title}
                        </h3>
                        <p className={`text-gray-600 mb-6 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                            {t.services.propertySales.description}
                        </p>
                        <ul className="space-y-2 text-sm text-gray-600">
                            {t.services.propertySales.features.map((feature: string, index: number) => (
                                <li key={index} className={`${isRTL ? 'font-arabic' : 'font-english'}`}>• {feature}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Property Rentals */}
                    <div className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${isRTL ? 'rtl' : ''}`}>
                        <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center mb-6">
                            <span className="text-2xl">🔑</span>
                        </div>
                        <h3 className={`text-xl font-bold text-gray-900 mb-4 ${isRTL ? 'font-arabic' : 'font-brand'}`}>
                            {t.services.propertyRentals.title}
                        </h3>
                        <p className={`text-gray-600 mb-6 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                            {t.services.propertyRentals.description}
                        </p>
                        <ul className="space-y-2 text-sm text-gray-600">
                            {t.services.propertyRentals.features.map((feature: string, index: number) => (
                                <li key={index} className={`${isRTL ? 'font-arabic' : 'font-english'}`}>• {feature}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Property Management */}
                    <div className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${isRTL ? 'rtl' : ''}`}>
                        <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-xl flex items-center justify-center mb-6">
                            <span className="text-2xl">⚙️</span>
                        </div>
                        <h3 className={`text-xl font-bold text-gray-900 mb-4 ${isRTL ? 'font-arabic' : 'font-brand'}`}>
                            {t.services.propertyManagement.title}
                        </h3>
                        <p className={`text-gray-600 mb-6 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                            {t.services.propertyManagement.description}
                        </p>
                        <ul className="space-y-2 text-sm text-gray-600">
                            {t.services.propertyManagement.features.map((feature: string, index: number) => (
                                <li key={index} className={`${isRTL ? 'font-arabic' : 'font-english'}`}>• {feature}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Investment Consulting */}
                    <div className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${isRTL ? 'rtl' : ''}`}>
                        <div className="w-16 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-xl flex items-center justify-center mb-6">
                            <span className="text-2xl">📈</span>
                        </div>
                        <h3 className={`text-xl font-bold text-gray-900 mb-4 ${isRTL ? 'font-arabic' : 'font-brand'}`}>
                            {t.services.investmentConsulting.title}
                        </h3>
                        <p className={`text-gray-600 mb-6 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                            {t.services.investmentConsulting.description}
                        </p>
                        <ul className="space-y-2 text-sm text-gray-600">
                            {t.services.investmentConsulting.features.map((feature: string, index: number) => (
                                <li key={index} className={`${isRTL ? 'font-arabic' : 'font-english'}`}>• {feature}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal Services */}
                    <div className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${isRTL ? 'rtl' : ''}`}>
                        <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl flex items-center justify-center mb-6">
                            <span className="text-2xl">⚖️</span>
                        </div>
                        <h3 className={`text-xl font-bold text-gray-900 mb-4 ${isRTL ? 'font-arabic' : 'font-brand'}`}>
                            {t.services.legalServices.title}
                        </h3>
                        <p className={`text-gray-600 mb-6 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                            {t.services.legalServices.description}
                        </p>
                        <ul className="space-y-2 text-sm text-gray-600">
                            {t.services.legalServices.features.map((feature: string, index: number) => (
                                <li key={index} className={`${isRTL ? 'font-arabic' : 'font-english'}`}>• {feature}</li>
                            ))}
                        </ul>
                    </div>

                    {/* Customer Support */}
                    <div className={`bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2 ${isRTL ? 'rtl' : ''}`}>
                        <div className="w-16 h-16 bg-gradient-to-br from-teal-500 to-cyan-600 rounded-xl flex items-center justify-center mb-6">
                            <span className="text-2xl">🎧</span>
                        </div>
                        <h3 className={`text-xl font-bold text-gray-900 mb-4 ${isRTL ? 'font-arabic' : 'font-brand'}`}>
                            {t.services.customerSupport.title}
                        </h3>
                        <p className={`text-gray-600 mb-6 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                            {t.services.customerSupport.description}
                        </p>
                        <ul className="space-y-2 text-sm text-gray-600">
                            {t.services.customerSupport.features.map((feature: string, index: number) => (
                                <li key={index} className={`${isRTL ? 'font-arabic' : 'font-english'}`}>• {feature}</li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* CTA Section */}
                <div className={`mt-16 text-center ${isRTL ? 'rtl' : ''}`}>
                    <div className="bg-gradient-to-r from-green-500 to-emerald-600 rounded-2xl p-8 text-white">
                        <h2 className={`text-3xl font-bold mb-4 ${isRTL ? 'font-arabic' : 'font-brand'}`}>
                            {t.services.cta.title}
                        </h2>
                        <p className={`text-xl mb-6 opacity-90 ${isRTL ? 'font-arabic' : 'font-english'}`}>
                            {t.services.cta.subtitle}
                        </p>
                        <button className={`bg-white text-green-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors duration-200 ${isRTL ? 'font-arabic' : 'font-brand'}`}>
                            {t.services.cta.button}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
