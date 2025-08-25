'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { useAuth } from '../contexts/AuthContext'
import { useLanguage } from '../contexts/LanguageContext'

export default function ProfilePage() {
    const { user, isAuthenticated, isLoading } = useAuth()
    const router = useRouter()
    const { t, isRTL } = useLanguage()

    useEffect(() => {
        if (!isLoading && !isAuthenticated) {
            router.push('/')
        }
    }, [isAuthenticated, isLoading, router])

    if (isLoading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-green-500"></div>
            </div>
        )
    }

    if (!isAuthenticated) {
        return null
    }

    return (
        <div className="min-h-screen bg-gray-50 py-12">
            <div className="container mx-auto px-4">
                <div className="max-w-4xl mx-auto">
                    {/* Header */}
                    <div className="text-center mb-12">
                        <h1 className="text-4xl font-bold text-gray-900 mb-4">
                            {isRTL ? 'الملف الشخصي' : 'Profile'}
                        </h1>
                        <p className="text-lg text-gray-600">
                            {isRTL ? 'مرحباً بك في ملفك الشخصي' : 'Welcome to your profile'}
                        </p>
                    </div>

                    {/* Profile Card */}
                    <div className="bg-white rounded-2xl shadow-xl p-8 mb-8">
                        <div className="flex items-center space-x-6 mb-8">
                            <div className="w-24 h-24 bg-gradient-to-br from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                                <span className="text-white font-bold text-3xl">
                                    {user?.firstName.charAt(0).toUpperCase()}
                                </span>
                            </div>
                            <div>
                                <h2 className="text-3xl font-bold text-gray-900">
                                    {user?.firstName} {user?.lastName}
                                </h2>
                                <p className="text-lg text-gray-600">
                                    @{user?.username}
                                </p>
                                <p className="text-sm text-gray-500">
                                    Partner ID: {user?.partnerId}
                                </p>
                            </div>
                        </div>

                        {/* Profile Details */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                    {isRTL ? 'المعلومات الشخصية' : 'Personal Information'}
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">
                                            {isRTL ? 'الاسم الأول' : 'First Name'}
                                        </label>
                                        <p className="text-lg text-gray-900 font-medium">
                                            {user?.firstName}
                                        </p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">
                                            {isRTL ? 'اسم العائلة' : 'Last Name'}
                                        </label>
                                        <p className="text-lg text-gray-900 font-medium">
                                            {user?.lastName}
                                        </p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">
                                            {isRTL ? 'البريد الإلكتروني' : 'Email'}
                                        </label>
                                        <p className="text-lg text-gray-900 font-medium">
                                            {user?.email}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div>
                                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                    {isRTL ? 'معلومات الحساب' : 'Account Information'}
                                </h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">
                                            {isRTL ? 'اسم المستخدم' : 'Username'}
                                        </label>
                                        <p className="text-lg text-gray-900 font-medium">
                                            {user?.username}
                                        </p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">
                                            {isRTL ? 'معرف الشريك' : 'Partner ID'}
                                        </label>
                                        <p className="text-lg text-gray-900 font-medium">
                                            {user?.partnerId}
                                        </p>
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-500 mb-1">
                                            {isRTL ? 'معرف المستخدم' : 'User ID'}
                                        </label>
                                        <p className="text-lg text-gray-900 font-medium">
                                            {user?.userContext?.uid}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* User Context */}
                        <div className="mt-8 pt-8 border-t border-gray-200">
                            <h3 className="text-xl font-semibold text-gray-900 mb-4">
                                {isRTL ? 'إعدادات النظام' : 'System Settings'}
                            </h3>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">
                                        {isRTL ? 'اللغة' : 'Language'}
                                    </label>
                                    <p className="text-lg text-gray-900 font-medium">
                                        {user?.userContext?.lang === 'en' ? 'English' : 'العربية'}
                                    </p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">
                                        {isRTL ? 'المنطقة الزمنية' : 'Time Zone'}
                                    </label>
                                    <p className="text-lg text-gray-900 font-medium">
                                        {user?.userContext?.tz}
                                    </p>
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-500 mb-1">
                                        {isRTL ? 'معرف المستخدم' : 'User ID'}
                                    </label>
                                    <p className="text-lg text-gray-900 font-medium">
                                        {user?.userContext?.uid}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <button
                            onClick={() => router.push('/')}
                            className="bg-gray-600 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200"
                        >
                            {isRTL ? 'العودة للرئيسية' : 'Back to Home'}
                        </button>
                        <button
                            onClick={() => router.push('/search')}
                            className="bg-green-600 hover:bg-green-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200"
                        >
                            {isRTL ? 'تصفح العقارات' : 'Browse Properties'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
