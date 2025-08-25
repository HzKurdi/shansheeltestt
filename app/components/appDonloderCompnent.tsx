import { useState, useEffect } from 'react'

interface AppDownloadModalProps {
    isOpen: boolean;
    onClose: () => void;
    isRTL: boolean;
    t: any;
}

export default function AppDownloadModal({ isOpen, onClose, isRTL, t }: AppDownloadModalProps) {
    const [isVisible, setIsVisible] = useState(false)

    useEffect(() => {
        if (isOpen) {
            setIsVisible(true)
        }
    }, [isOpen])

    const handleClose = () => {
        setIsVisible(false)
        setTimeout(onClose, 300) // Wait for animation to complete
    }

    const handleOverlayClick = (e: { target: any; currentTarget: any; }) => {
        if (e.target === e.currentTarget) {
            handleClose()
        }
    }

    if (!isOpen) return null

    return (
        <div
            className={`fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${isVisible ? 'opacity-100' : 'opacity-0'
                }`}
            onClick={handleOverlayClick}
        >
            <div
                className={`relative bg-white rounded-3xl shadow-2xl max-w-md w-full mx-4 transform transition-all duration-300 ${isVisible ? 'scale-100 translate-y-0' : 'scale-95 translate-y-4'
                    } ${isRTL ? 'text-right' : 'text-left'}`}
            >
                {/* Close Button */}
                <button
                    onClick={handleClose}
                    className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'} text-gray-400 hover:text-gray-600 transition-colors duration-200 z-10`}
                >
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>

                {/* Header with gradient background */}
                <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-t-3xl p-8 text-white text-center">
                    <div className="mb-4">
                        <svg className="w-16 h-16 mx-auto mb-2" fill="currentColor" viewBox="0 0 24 24">
                            <path d="M17 2H7C5.9 2 5 2.9 5 4v16c0 1.1.9 2 2 2h10c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 18H7V4h10v16zm-5.5-6.5c0-.83.67-1.5 1.5-1.5s1.5.67 1.5 1.5-.67 1.5-1.5 1.5-1.5-.67-1.5-1.5zM9 6h6v8H9V6z" />
                        </svg>
                    </div>
                    <h2 className="text-2xl font-bold mb-2">
                        {isRTL ? 'حمّل تطبيق شناشيل' : 'Download Shanashel App'}
                    </h2>
                    <p className="text-green-100 text-sm">
                        {isRTL
                            ? 'احصل على أفضل تجربة للبحث عن العقارات في العراق'
                            : 'Get the best property search experience in Iraq'
                        }
                    </p>
                </div>

                {/* Content */}
                <div className="p-8">
                    {/* Features */}
                    <div className="mb-6">
                        <div className="flex items-center gap-3 mb-3">
                            <div className="flex text-yellow-400">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                                    </svg>
                                ))}
                            </div>
                            <span className="text-gray-600 text-sm">
                                {isRTL ? '4.8 تقييم المستخدمين' : '4.8 User Rating'}
                            </span>
                        </div>

                        <div className="space-y-2 text-gray-600 text-sm">
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span>{isRTL ? 'بحث سريع ومتقدم عن العقارات' : 'Fast & advanced property search'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span>{isRTL ? 'صور عالية الجودة وجولات افتراضية' : 'High-quality photos & virtual tours'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span>{isRTL ? 'تواصل مباشر مع أصحاب العقارات' : 'Direct contact with property owners'}</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                                <span>{isRTL ? 'إشعارات فورية للعقارات الجديدة' : 'Instant notifications for new properties'}</span>
                            </div>
                        </div>
                    </div>

                    {/* Download Buttons */}
                    <div className="space-y-3">
                        {/* App Store Button */}
                        <a
                            href="https://apps.apple.com/us/app/shanashel-%D8%B4%D9%86%D8%A7%D8%B4%D9%8A%D9%84/id6744299567"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center w-full bg-black text-white px-6 py-4 rounded-2xl hover:bg-gray-800 transition-all duration-200 transform hover:scale-105 group"
                        >
                            <svg className="w-8 h-8 mr-4 group-hover:scale-110 transition-transform duration-200" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                            </svg>
                            <div className={isRTL ? 'text-right' : 'text-left'}>
                                <div className="text-xs text-gray-300">
                                    {isRTL ? 'حمّل من' : 'Download on the'}
                                </div>
                                <div className="text-lg font-semibold">
                                    {isRTL ? 'App Store' : 'App Store'}
                                </div>
                            </div>
                        </a>

                        {/* Google Play Button */}
                        <a
                            href="https://play.google.com/store/apps/details?id=com.shanasheel.app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center justify-center w-full bg-gradient-to-r from-green-500 to-green-600 text-white px-6 py-4 rounded-2xl hover:from-green-600 hover:to-green-700 transition-all duration-200 transform hover:scale-105 group"
                        >
                            <svg className="w-8 h-8 mr-4 group-hover:scale-110 transition-transform duration-200" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M3 20.5v-17c0-.35.19-.68.49-.86L12.81 12 3.49 21.36c-.3-.18-.49-.51-.49-.86M13.69 12.93L16.4 15.1c.48.26.81.56.81.9 0 .33-.33.63-.81.9l-2.71 2.17-1.24-1.24 2.24-1.79v-.09L13.69 12.93M13.69 11.07l1 1-2.24-1.79v-.09l2.24-1.79 1.24 1.24-2.71 2.17c-.48.26-.81.56-.81.9 0 .33.33.63.81.9M20.5 3v17c0 .35-.19.68-.49.86L11.19 12l8.82-8.64c.3.18.49.51.49.86" />
                            </svg>
                            <div className={isRTL ? 'text-right' : 'text-left'}>
                                <div className="text-xs text-green-100">
                                    {isRTL ? 'احصل عليه من' : 'Get it on'}
                                </div>
                                <div className="text-lg font-semibold">
                                    {isRTL ? 'Google Play' : 'Google Play'}
                                </div>
                            </div>
                        </a>
                    </div>

                    {/* QR Code Section (Optional) */}
                    <div className="mt-6 text-center">
                        <p className="text-gray-500 text-xs">
                            {isRTL
                                ? 'أو امسح رمز QR للتحميل السريع'
                                : 'Or scan QR code for quick download'
                            }
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}