'use client'

import Link from 'next/link'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faApple, faGooglePlay, faFacebook, faTwitter, faInstagram, faLinkedin, faYoutube } from '@fortawesome/free-brands-svg-icons'
import { useLanguage } from '../../contexts/LanguageContext'

export default function Footer() {
    const { t, isRTL } = useLanguage()

    const socialLinks = [
        {
            icon: faFacebook,
            href: 'https://web.facebook.com/shanashelcom?_rdc=1&_rdr#',
            label: 'Facebook',
            bgColor: 'bg-blue-600 hover:bg-blue-700',
            iconColor: 'text-blue-100'
        },
        {
            icon: faTwitter,
            href: 'https://x.com/ShanashelC',
            label: 'Twitter',
            bgColor: 'bg-sky-500 hover:bg-sky-600',
            iconColor: 'text-sky-100'
        },
        {
            icon: faInstagram,
            href: 'https://www.instagram.com/shanashelcom/',
            label: 'Instagram',
            bgColor: 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600',
            iconColor: 'text-white'
        },
        {
            icon: faLinkedin,
            href: 'https://www.linkedin.com/company/shanashelcom',
            label: 'LinkedIn',
            bgColor: 'bg-blue-700 hover:bg-blue-800',
            iconColor: 'text-blue-100'
        },
        {
            icon: faYoutube,
            href: 'https://www.youtube.com/channel/UC9-GpJWSDPkvITINghyKmNA',
            label: 'YouTube',
            bgColor: 'bg-red-600 hover:bg-red-700',
            iconColor: 'text-red-100'
        }
    ]

    const quickLinks = [
        { href: '/', label: t.nav.home },
        { href: '/about', label: t.nav.about },
        { href: '/services', label: t.nav.services },
        { href: '/contact', label: t.nav.contact },
        { href: '/privacy', label: t.nav.privacy }
    ]

    return (
        <footer className="relative bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-5">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='2'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
            </div>

            {/* Main Footer Content */}
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className={`grid grid-cols-1 lg:grid-cols-12 gap-12 ${isRTL ? 'text-right' : 'text-left'}`}>
                    
                    {/* Company Info - Spans 5 columns */}
                    <div className="lg:col-span-5">
                        {/* Logo Section */}
                        <div className="mb-8">
                            <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-green-400 to-emerald-500 rounded-2xl mb-4 shadow-lg">
                                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                                </svg>
                            </div>
                            <h3 className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-500 bg-clip-text text-transparent mb-4">
                                Shanashel
                            </h3>
                        </div>

                        {/* Description */}
                        <p className="text-lg text-gray-300 mb-6 leading-relaxed">
                            {t.footer.description}
                        </p>

                        {/* Contact Info */}
                        <div className="space-y-3 mb-8">
                            <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''} text-gray-300 hover:text-green-400 transition-colors duration-200`}>
                                <div className="w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center mr-3">
                                    <svg className="w-3 h-3 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                                    </svg>
                                </div>
                                <span>{t.footer.address}</span>
                            </div>
                            <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''} text-gray-300 hover:text-green-400 transition-colors duration-200`}>
                                <div className="w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center mr-3">
                                    <svg className="w-3 h-3 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"/>
                                    </svg>
                                </div>
                                <span>{t.footer.buildingInfo}</span>
                            </div>
                            <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''} text-gray-300 hover:text-green-400 transition-colors duration-200`}>
                                <div className="w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center mr-3">
                                    <svg className="w-3 h-3 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                                    </svg>
                                </div>
                                <span>+964 780 055 7700</span>
                            </div>
                            <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''} text-gray-300 hover:text-green-400 transition-colors duration-200`}>
                                <div className="w-5 h-5 bg-green-500/20 rounded-full flex items-center justify-center mr-3">
                                    <svg className="w-3 h-3 text-green-400" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"/>
                                    </svg>
                                </div>
                                <span>info@shanashel.com</span>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="mb-8">
                            <h4 className="font-semibold mb-4 text-green-400 text-lg">{t.footer.followUs || 'Follow Us'}</h4>
                            <div className={`flex space-x-3 ${isRTL ? 'flex-row-reverse space-x-reverse' : ''}`}>
                                {socialLinks.map((social, index) => (
                                    <a
                                        key={index}
                                        href={social.href}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className={`w-12 h-12 ${social.bgColor} rounded-xl flex items-center justify-center transition-all duration-300 transform hover:scale-110 hover:shadow-lg`}
                                        aria-label={social.label}
                                    >
                                        <FontAwesomeIcon icon={social.icon} className={`text-lg ${social.iconColor}`} />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Quick Links - Spans 3 columns */}
                    <div className="lg:col-span-2">
                        <h4 className="font-bold text-xl mb-6 text-white">{t.footer.quickLinks}</h4>
                        <div className="space-y-3">
                            {quickLinks.map((link, index) => (
                                <Link 
                                    key={index}
                                    href={link.href} 
                                    className="block text-gray-300 hover:text-green-400 transition-all duration-200 transform hover:translate-x-1 hover:translate-x-[-1px]"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </div>

                    {/* App Download - Spans 4 columns */}
                    <div className="lg:col-span-5">
                        <h4 className="font-bold text-xl mb-6 text-white">{t.footer.downloadApp}</h4>
                        <p className="text-gray-300 mb-6 leading-relaxed">
                            {isRTL 
                                ? 'احصل على تطبيق شناشيل للوصول السريع إلى جميع العقارات والخدمات'
                                : 'Get the Shanashel app for quick access to all properties and services'
                            }
                        </p>
                        
                        <div className="space-y-4">
                            {/* App Store */}
                            <a
                                href="https://apps.apple.com/us/app/shanashel-%D8%B4%D9%86%D8%A7%D8%B4%D9%8A%D9%84/id6744299567"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center w-full bg-black/80 backdrop-blur-sm text-white px-6 py-4 rounded-2xl hover:bg-black transition-all duration-300 transform hover:scale-105 hover:shadow-2xl border border-gray-700 hover:border-gray-600"
                            >
                                <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mr-4 group-hover:bg-gray-700 transition-colors duration-200">
                                    <FontAwesomeIcon icon={faApple} className="text-2xl text-white" />
                                </div>
                                <div className="flex-1">
                                    <div className="text-xs text-gray-400 mb-1">{t.footer.appStoreText}</div>
                                    <div className="text-base font-bold">{t.footer.appStore}</div>
                                </div>
                                <div className="w-8 h-8 bg-gray-700 rounded-full flex items-center justify-center group-hover:bg-gray-600 transition-colors duration-200">
                                    <svg className="w-4 h-4 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </a>

                            {/* Google Play */}
                            <a
                                href="https://play.google.com/store/apps/details?id=com.shanasheel.app"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex items-center w-full bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-4 rounded-2xl hover:from-green-600 hover:to-emerald-700 transition-all duration-300 transform hover:scale-105 hover:shadow-2xl"
                            >
                                <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-xl flex items-center justify-center mr-4 group-hover:bg-white/30 transition-colors duration-200">
                                    <FontAwesomeIcon icon={faGooglePlay} className="text-2xl text-white" />
                                </div>
                                <div className="flex-1">
                                    <div className="text-xs text-green-100 mb-1">{t.footer.googlePlayText}</div>
                                    <div className="text-base font-bold">{t.footer.googlePlay}</div>
                                </div>
                                <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center group-hover:bg-white/30 transition-colors duration-200">
                                    <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </a>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="border-t border-gray-700/50 mt-12 pt-8">
                    <div className="flex flex-col md:flex-row items-center justify-between">
                        <p className="text-gray-400 text-sm mb-4 md:mb-0">
                            &copy; {t.footer.copyright}
                        </p>
                        <div className="flex items-center space-x-6 text-sm text-gray-400">
                            <span className="flex items-center">
                                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                {isRTL ? 'متصل 24/7' : 'Online 24/7'}
                            </span>
                            <span className="flex items-center">
                                <div className="w-2 h-2 bg-green-500 rounded-full mr-2"></div>
                                {isRTL ? 'مرخص' : 'Licensed'}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    )
}