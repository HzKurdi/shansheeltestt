'use client'

import { useState } from 'react'
import { Property } from '../../types/property'

interface SharePropertyDialogProps {
    isOpen: boolean
    onClose: () => void
    property: Property
    isRTL: boolean
}

export default function SharePropertyDialog({ isOpen, onClose, property, isRTL }: SharePropertyDialogProps) {
    const [copied, setCopied] = useState(false)
    
    if (!isOpen) return null

    const propertyUrl = `${window.location.origin}/property/${property.id}`
    const shareText = `${isRTL ? 'شاهد هذا العقار:' : 'Check out this property:'} ${property.title}`

    const shareOptions = [
        {
            name: 'WhatsApp',
            icon: '💬',
            color: 'bg-green-500 hover:bg-green-600',
            action: () => {
                const whatsappUrl = `https://wa.me/?text=${encodeURIComponent(shareText + ' ' + propertyUrl)}`
                window.open(whatsappUrl, '_blank')
            }
        },
        {
            name: 'Facebook',
            icon: '📘',
            color: 'bg-blue-600 hover:bg-blue-700',
            action: () => {
                const facebookUrl = `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(propertyUrl)}`
                window.open(facebookUrl, '_blank')
            }
        },
        {
            name: 'Email',
            icon: '📧',
            color: 'bg-gray-600 hover:bg-gray-700',
            action: () => {
                const emailUrl = `mailto:?subject=${encodeURIComponent(shareText)}&body=${encodeURIComponent(shareText + ' ' + propertyUrl)}`
                window.open(emailUrl)
            }
        },
        {
            name: isRTL ? 'نسخ الرابط' : 'Copy Link',
            icon: '📋',
            color: 'bg-purple-600 hover:bg-purple-700',
            action: async () => {
                try {
                    await navigator.clipboard.writeText(propertyUrl)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 2000)
                } catch (err) {
                    // Fallback for older browsers
                    const textArea = document.createElement('textarea')
                    textArea.value = propertyUrl
                    document.body.appendChild(textArea)
                    textArea.select()
                    document.execCommand('copy')
                    document.body.removeChild(textArea)
                    setCopied(true)
                    setTimeout(() => setCopied(false), 2000)
                }
            }
        }
    ]

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full mx-4">
                {/* Header */}
                <div className="p-6 border-b border-gray-200">
                    <div className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-center justify-between`}>
                        <h3 className="text-xl font-bold text-gray-900">
                            {isRTL ? 'مشاركة العقار' : 'Share Property'}
                        </h3>
                        <button
                            onClick={onClose}
                            className="text-gray-400 hover:text-gray-600 transition-colors"
                        >
                            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                        </button>
                    </div>
                    <p className="text-gray-600 mt-2">
                        {isRTL ? 'اختر طريقة المشاركة المفضلة لديك' : 'Choose your preferred sharing method'}
                    </p>
                </div>

                {/* Share Options */}
                <div className="p-6">
                    <div className="grid grid-cols-2 gap-4">
                        {shareOptions.map((option, index) => (
                            <button
                                key={index}
                                onClick={option.action}
                                className={`${option.color} text-white p-4 rounded-xl transition-all duration-200 transform hover:scale-105 hover:shadow-lg flex flex-col items-center gap-3`}
                            >
                                <span className="text-2xl">{option.icon}</span>
                                <span className="font-medium text-sm">{option.name}</span>
                            </button>
                        ))}
                    </div>

                    {/* Copy Success Message */}
                    {copied && (
                        <div className="mt-4 p-3 bg-green-100 border border-green-300 rounded-lg text-center">
                            <span className="text-green-800 text-sm font-medium">
                                {isRTL ? 'تم نسخ الرابط بنجاح!' : 'Link copied successfully!'}
                            </span>
                        </div>
                    )}

                    {/* Property URL */}
                    <div className="mt-6 p-3 bg-gray-50 rounded-lg">
                        <p className="text-xs text-gray-500 mb-2">
                            {isRTL ? 'رابط العقار:' : 'Property URL:'}
                        </p>
                        <p className="text-sm text-gray-700 break-all font-mono">
                            {propertyUrl}
                        </p>
                    </div>
                </div>

                {/* Footer */}
                <div className="p-6 border-t border-gray-200">
                    <button
                        onClick={onClose}
                        className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-xl font-medium transition-colors"
                    >
                        {isRTL ? 'إغلاق' : 'Close'}
                    </button>
                </div>
            </div>
        </div>
    )
}
