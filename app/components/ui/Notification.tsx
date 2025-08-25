'use client'

import React, { useEffect, useState } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'

interface NotificationProps {
    message: string
    type: 'success' | 'error' | 'info'
    isVisible: boolean
    onClose: () => void
    duration?: number
}

export default function Notification({ 
    message, 
    type, 
    isVisible, 
    onClose, 
    duration = 4000 
}: NotificationProps) {
    const { isRTL } = useLanguage()
    const [isAnimating, setIsAnimating] = useState(false)

    useEffect(() => {
        if (isVisible) {
            setIsAnimating(true)
            const timer = setTimeout(() => {
                setIsAnimating(false)
                setTimeout(onClose, 300) // Wait for animation to complete
            }, duration)
            return () => clearTimeout(timer)
        }
    }, [isVisible, duration, onClose])

    if (!isVisible) return null

    const getTypeStyles = () => {
        switch (type) {
            case 'success':
                return 'bg-green-500 border-green-600 text-white'
            case 'error':
                return 'bg-red-500 border-red-600 text-white'
            case 'info':
                return 'bg-blue-500 border-blue-600 text-white'
            default:
                return 'bg-gray-500 border-gray-600 text-white'
        }
    }

    const getIcon = () => {
        switch (type) {
            case 'success':
                return '✅'
            case 'error':
                return '❌'
            case 'info':
                return 'ℹ️'
            default:
                return '💬'
        }
    }

    return (
        <div className={`fixed top-4 ${isRTL ? 'left-4' : 'right-4'} z-50 transition-all duration-300 ${
            isAnimating ? 'translate-y-0 opacity-100' : 'translate-y-[-100%] opacity-0'
        }`}>
            <div className={`flex items-center gap-3 p-4 rounded-xl border-2 shadow-lg max-w-sm ${getTypeStyles()}`}>
                <span className="text-xl">{getIcon()}</span>
                <p className="flex-1 text-sm font-medium">{message}</p>
                <button
                    onClick={() => {
                        setIsAnimating(false)
                        setTimeout(onClose, 300)
                    }}
                    className="text-white/80 hover:text-white transition-colors p-1 hover:bg-white/20 rounded-full"
                >
                    ✕
                </button>
            </div>
        </div>
    )
}
