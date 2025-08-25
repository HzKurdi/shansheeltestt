'use client'

import React, { useState } from 'react'
import Link from 'next/link'
import { useLanguage } from '../../contexts/LanguageContext'
import { useAuth } from '../../contexts/AuthContext'
import AuthModal from '../auth/AuthModal'
import UserProfile from '../auth/UserProfile'

export default function Header() {
    const { t, isRTL, locale, setLocale } = useLanguage()
    const { isAuthenticated } = useAuth()
    const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
    const [authMode, setAuthMode] = useState<'login' | 'register'>('register')

    const toggleLanguage = () => {
        setLocale(locale === 'en' ? 'ar' : 'en')
    }

    const openAuthModal = (mode: 'login' | 'register') => {
        setAuthMode(mode)
        setIsAuthModalOpen(true)
    }

    return (
        <header className="bg-white shadow-lg sticky top-0 z-50 w-full border-b border-gray-200">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between h-20">
                    {/* Logo and App Name */}
                    <Link href="/" className="flex items-center space-x-3 group">
                        <div className="relative w-20 h-19 to-emerald-600 rounded-xl  group-hover:shadow-xl transition-all duration-300 transform group-hover:scale-105 flex items-center justify-center">
                            <img 
                                src="/logo.png" 
                                alt="Shanashel Logo" 
                                className="w-18 h-18 object-contain"
                                onError={(e) => {
                                    const target = e.target as HTMLImageElement
                                    target.style.display = 'none'
                                    target.nextElementSibling?.classList.remove('hidden')
                                }}
                            />
                            <span className="text-white text-xl font-bold hidden">S</span>
                        </div>
                        <div className="flex flex-col">
                            <h1 className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-700 bg-clip-text text-transparent">
                                Shanashel
                            </h1>
                            <p className="text-sm text-gray-600 font-medium">
                                {isRTL ? 'وكالة عقارية موثوقة' : 'Trusted Real Estate Agency'}
                            </p>
                        </div>
                    </Link>

                    {/* Navigation */}
                    <nav className="hidden md:flex items-center space-x-8">
                        <Link href="/" className="text-gray-700 hover:text-green-600 transition-colors duration-200 font-medium font-english relative group">
                            Home
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
                        </Link>
                        <Link href="/search" className="text-gray-700 hover:text-green-600 transition-colors duration-200 font-medium font-english relative group">
                            Properties
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
                        </Link>
                        <Link href="/services" className="text-gray-700 hover:text-green-600 transition-colors duration-200 font-medium font-english relative group">
                            Services
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
                        </Link>
                        <Link href="/about" className="text-gray-700 hover:text-green-600 transition-colors duration-200 font-medium font-english relative group">
                            About
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
                        </Link>
                        <Link href="/contact" className="text-gray-700 hover:text-green-600 transition-colors duration-200 font-medium font-english relative group">
                            Contact
                            <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all duration-200 group-hover:w-full"></span>
                        </Link>
                    </nav>

                    {/* Right Side - Language Switch and Auth */}
                    <div className="flex items-center space-x-4">
                        {/* Language Switch */}
                        <button
                            onClick={toggleLanguage}
                            className="px-4 py-2 bg-green-100 hover:bg-green-200 text-green-700 hover:text-green-800 rounded-lg transition-all duration-200 font-medium font-arabic hover:shadow-md transform hover:scale-105 border border-green-200"
                        >
                            {isRTL ? 'EN' : 'عربي'}
                        </button>

                        {/* Auth Section */}
                        {isAuthenticated ? (
                            <UserProfile />
                        ) : (
                            <button
                                onClick={() => openAuthModal('register')}
                                className="bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 text-white px-6 py-3 rounded-lg font-semibold transition-all duration-300 transform hover:scale-105 hover:shadow-lg shadow-md"
                            >
                                Become a Member
                            </button>
                        )}
                    </div>
                </div>
            </div>

            {/* Auth Modal */}
            <AuthModal
                isOpen={isAuthModalOpen}
                onClose={() => setIsAuthModalOpen(false)}
                initialMode={authMode}
            />
        </header>
    )
}
