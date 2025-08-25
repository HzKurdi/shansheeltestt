'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

export default function PrivacyPage() {
    const { t, isRTL } = useLanguage()
    const [activeSection, setActiveSection] = useState<string>('')

    // Scroll-triggered animations and navigation
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in-up')
                        setActiveSection(entry.target.id)
                    }
                })
            },
            { threshold: 0.3 }
        )

        document.querySelectorAll('.fade-in-section').forEach((el) => {
            observer.observe(el)
        })

        return () => observer.disconnect()
    }, [])

    const scrollToSection = (sectionId: string) => {
        const element = document.getElementById(sectionId)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

    const privacySections = [
        {
            id: 'introduction',
            title: isRTL ? 'مقدمة' : 'Introduction',
            icon: '👋',
            content: {
                en: "Welcome to Shanashel! Your privacy is important to us. This Privacy Policy explains how we collect, use, and protect your personal information when you use our real estate application (\"App\"). By using the App, you agree to the terms outlined in this policy.",
                ar: "مرحباً بك في شناشيل! خصوصيتك مهمة بالنسبة لنا. تشرح سياسة الخصوصية هذه كيفية جمع واستخدام وحماية معلوماتك الشخصية عند استخدام تطبيق العقارات الخاص بنا (\"التطبيق\"). باستخدام التطبيق، فإنك توافق على الشروط المذكورة في هذه السياسة."
            }
        },
        {
            id: 'information-collection',
            title: isRTL ? 'المعلومات التي نجمعها' : 'Information We Collect',
            icon: '📊',
            content: {
                en: "We may collect the following types of information:",
                ar: "قد نجمع الأنواع التالية من المعلومات:"
            },
            subsections: [
                {
                    title: isRTL ? 'المعلومات الشخصية:' : 'Personal Information:',
                    items: [
                        isRTL ? 'الاسم وعنوان البريد الإلكتروني ورقم الهاتف' : 'Name, email address, phone number',
                        isRTL ? 'بيانات الموقع (إذا تم السماح من قبل المستخدم)' : 'Location data (if permitted by the user)',
                        isRTL ? 'معلومات الملف الشخصي للمستخدم (إن أمكن)' : 'User profile information (if applicable)'
                    ]
                },
                {
                    title: isRTL ? 'المعلومات غير الشخصية:' : 'Non-Personal Information:',
                    items: [
                        isRTL ? 'معلومات الجهاز (مثل الطراز وإصدار نظام التشغيل)' : 'Device information (e.g., model, OS version)',
                        isRTL ? 'بيانات استخدام التطبيق والتحليلات' : 'App usage data and analytics',
                        isRTL ? 'عنوان IP وملفات تعريف الارتباط (لمستخدمي الموقع الإلكتروني، إن أمكن)' : 'IP address and cookies (for website users, if applicable)'
                    ]
                }
            ]
        },
        {
            id: 'information-usage',
            title: isRTL ? 'كيف نستخدم معلوماتك' : 'How We Use Your Information',
            icon: '🔧',
            content: {
                en: "We use your information for the following purposes:",
                ar: "نستخدم معلوماتك للأغراض التالية:"
            },
            items: [
                isRTL ? 'لتقديم وتحسين خدماتنا' : 'To provide and improve our services',
                isRTL ? 'لتسهيل قوائم العقارات والمعاملات' : 'To facilitate property listings and transactions',
                isRTL ? 'لتخصيص تجربتك' : 'To personalize your experience',
                isRTL ? 'لضمان الأمان ومنع الاحتيال' : 'To ensure security and prevent fraud',
                isRTL ? 'للامتثال للالتزامات القانونية' : 'To comply with legal obligations'
            ]
        },
        {
            id: 'data-sharing',
            title: isRTL ? 'مشاركة البيانات والخدمات الخارجية' : 'Data Sharing & Third-Party Services',
            icon: '🤝',
            content: {
                en: "We do not sell your personal data. However, we may share data with:",
                ar: "نحن لا نبيع بياناتك الشخصية. ومع ذلك، قد نشارك البيانات مع:"
            },
            items: [
                isRTL ? 'مقدمي الخدمات المساعدين في وظائف التطبيق (مثل معالجات الدفع ومقدمي التحليلات)' : 'Service providers assisting in app functionality (e.g., payment processors, analytics providers)',
                isRTL ? 'السلطات القانونية إذا تطلب القانون ذلك' : 'Legal authorities if required by law',
                isRTL ? 'الشركاء التجاريين (بموافقة المستخدم)' : 'Business partners (with user consent)'
            ]
        },
        {
            id: 'data-security',
            title: isRTL ? 'أمان البيانات' : 'Data Security',
            icon: '🔒',
            content: {
                en: "We take reasonable measures to protect your data from unauthorized access, loss, or misuse. However, no method of data transmission over the internet is 100% secure.",
                ar: "نتخذ تدابير معقولة لحماية بياناتك من الوصول غير المصرح به أو الفقدان أو سوء الاستخدام. ومع ذلك، لا توجد طريقة لنقل البيانات عبر الإنترنت آمنة بنسبة 100%."
            }
        },
        {
            id: 'user-rights',
            title: isRTL ? 'حقوق المستخدم والخيارات' : 'User Rights & Choices',
            icon: '⚖️',
            content: {
                en: "You have the right to:",
                ar: "لك الحق في:"
            },
            items: [
                isRTL ? 'الوصول إلى بياناتك الشخصية أو تحديثها أو حذفها' : 'Access, update, or delete your personal data',
                isRTL ? 'إلغاء الاشتراك في أنشطة معالجة البيانات معينة' : 'Opt-out of certain data processing activities',
                isRTL ? 'تعطيل خدمات الموقع في أي وقت' : 'Disable location services at any time'
            ]
        },
        {
            id: 'cookies',
            title: isRTL ? 'ملفات تعريف الارتباط وتقنيات التتبع' : 'Cookies & Tracking Technologies',
            icon: '🍪',
            content: {
                en: "We may use cookies and similar technologies to enhance user experience and gather analytics. You can manage cookie preferences through your device settings.",
                ar: "قد نستخدم ملفات تعريف الارتباط والتقنيات المماثلة لتحسين تجربة المستخدم وجمع التحليلات. يمكنك إدارة تفضيلات ملفات تعريف الارتباط من خلال إعدادات جهازك."
            }
        },
        {
            id: 'children-privacy',
            title: isRTL ? 'خصوصية الأطفال' : 'Children\'s Privacy',
            icon: '👶',
            content: {
                en: "Our App is not intended for children under 13. We do not knowingly collect personal data from children.",
                ar: "تطبيقنا غير مخصص للأطفال دون سن 13 عاماً. نحن لا نجمع عن قصد البيانات الشخصية من الأطفال."
            }
        },
        {
            id: 'policy-changes',
            title: isRTL ? 'التغييرات على هذه السياسة' : 'Changes to This Policy',
            icon: '🔄',
            content: {
                en: "We may update this Privacy Policy periodically. Users will be notified of significant changes through the App or other communication methods.",
                ar: "قد نقوم بتحديث سياسة الخصوصية هذه بشكل دوري. سيتم إشعار المستخدمين بالتغييرات المهمة من خلال التطبيق أو طرق الاتصال الأخرى."
            }
        },
        {
            id: 'contact',
            title: isRTL ? 'تواصل معنا' : 'Contact Us',
            icon: '📞',
            content: {
                en: "If you have any questions or concerns regarding this Privacy Policy, please contact us at:",
                ar: "إذا كان لديك أي أسئلة أو مخاوف بخصوص سياسة الخصوصية هذه، فيرجى التواصل معنا على:"
            }
        }
    ]

    const tableOfContents = privacySections.map(section => ({
        id: section.id,
        title: section.title,
        icon: section.icon
    }))

    return (
        <div className={`min-h-screen bg-gray-50 ${isRTL ? 'text-right' : 'text-left'}`}>
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-green-600 to-teal-600 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center text-white fade-in-section">
                        <div className="text-6xl mb-6">🔒</div>
                        <h1 className="text-5xl md:text-6xl font-bold mb-6">
                            {isRTL ? 'سياسة الخصوصية' : 'Privacy Policy'}
                        </h1>
                        <p className="text-xl md:text-2xl mb-6 opacity-90 max-w-3xl mx-auto">
                            {isRTL
                                ? 'نحن ملتزمون بحماية خصوصيتك وأمان بياناتك الشخصية'
                                : 'We are committed to protecting your privacy and the security of your personal data'
                            }
                        </p>
                        <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 inline-block">
                            <p className="text-green-100 font-medium">
                                {isRTL ? 'تاريخ السريان: 23 مارس 2025' : 'Effective Date: March 23, 2025'}
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid lg:grid-cols-4 gap-12">
                    {/* Table of Contents - Sticky Sidebar */}
                    <div className="lg:col-span-1">
                        <div className="sticky top-8">
                            <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-6">
                                <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-3">
                                    <span className="text-2xl">📋</span>
                                    {isRTL ? 'جدول المحتويات' : 'Table of Contents'}
                                </h3>
                                <nav className="space-y-2">
                                    {tableOfContents.map((item, index) => (
                                        <button
                                            key={item.id}
                                            onClick={() => scrollToSection(item.id)}
                                            className={`w-full text-left p-3 rounded-xl transition-all duration-200 flex items-center gap-3 ${activeSection === item.id
                                                ? 'bg-gradient-to-r from-green-500 to-teal-600 text-white shadow-md'
                                                : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                                }`}
                                        >
                                            <span className="text-lg">{item.icon}</span>
                                            <span className="text-sm font-medium">{item.title}</span>
                                        </button>
                                    ))}
                                </nav>
                            </div>
                        </div>
                    </div>

                    {/* Main Content */}
                    <div className="lg:col-span-3">
                        <div className="space-y-12">
                            {privacySections.map((section, index) => (
                                <section
                                    key={section.id}
                                    id={section.id}
                                    className="fade-in-section bg-white rounded-3xl shadow-lg border border-gray-100 p-8 hover:shadow-xl transition-all duration-300"
                                >
                                    <div className="flex items-center gap-4 mb-6">
                                        <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white text-xl font-bold">
                                            {index + 1}
                                        </div>
                                        <div className="text-4xl">{section.icon}</div>
                                        <h2 className="text-3xl font-bold text-gray-900">
                                            {section.title}
                                        </h2>
                                    </div>

                                    <div className="prose prose-lg max-w-none">
                                        <p className="text-gray-700 leading-relaxed mb-6">
                                            {isRTL ? section.content.ar : section.content.en}
                                        </p>

                                        {/* Subsections for Information Collection */}
                                        {section.subsections && (
                                            <div className="space-y-6">
                                                {section.subsections.map((subsection, subIndex) => (
                                                    <div key={subIndex} className="bg-gray-50 rounded-2xl p-6">
                                                        <h4 className="text-xl font-semibold text-gray-900 mb-4">
                                                            {subsection.title}
                                                        </h4>
                                                        <ul className="space-y-3">
                                                            {subsection.items.map((item, itemIndex) => (
                                                                <li key={itemIndex} className="flex items-start gap-3">
                                                                    <div className="w-2 h-2 bg-green-500 rounded-full mt-3 flex-shrink-0"></div>
                                                                    <span className="text-gray-700">{item}</span>
                                                                </li>
                                                            ))}
                                                        </ul>
                                                    </div>
                                                ))}
                                            </div>
                                        )}

                                        {/* Regular list items */}
                                        {section.items && (
                                            <ul className="space-y-4">
                                                {section.items.map((item, itemIndex) => (
                                                    <li key={itemIndex} className="flex items-start gap-3">
                                                        <div className="w-2 h-2 bg-green-500 rounded-full mt-3 flex-shrink-0"></div>
                                                        <span className="text-gray-700">{item}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        )}

                                        {/* Contact Information */}
                                        {section.id === 'contact' && (
                                            <div className="bg-gradient-to-br from-green-50 to-teal-50 rounded-2xl p-6 mt-6">
                                                <h4 className="text-xl font-semibold text-gray-900 mb-4">
                                                    {isRTL ? 'فريق دعم شناشيل' : 'Shanashel Support Team'}
                                                </h4>
                                                <div className="space-y-3">
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-2xl">📧</span>
                                                        <div>
                                                            <p className="text-gray-600 text-sm">
                                                                {isRTL ? 'البريد الإلكتروني:' : 'Email:'}
                                                            </p>
                                                            <a
                                                                href="mailto:info@shanashel.com"
                                                                className="text-green-600 font-semibold hover:text-green-700 transition-colors"
                                                            >
                                                                info@shanashel.com
                                                            </a>
                                                        </div>
                                                    </div>
                                                    <div className="flex items-center gap-3">
                                                        <span className="text-2xl">📞</span>
                                                        <div>
                                                            <p className="text-gray-600 text-sm">
                                                                {isRTL ? 'الهاتف:' : 'Phone:'}
                                                            </p>
                                                            <a
                                                                href="tel:+9647800557700"
                                                                className="text-green-600 font-semibold hover:text-green-700 transition-colors"
                                                            >
                                                                +964 780 055 7700
                                                            </a>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                </section>
                            ))}
                        </div>

                        {/* Final Acknowledgment */}
                        <div className="bg-gradient-to-r from-green-600 to-teal-600 rounded-3xl p-8 text-white text-center mt-12 fade-in-section">
                            <div className="text-4xl mb-4">✅</div>
                            <h3 className="text-2xl font-bold mb-4">
                                {isRTL ? 'إقرار الموافقة' : 'Acknowledgment'}
                            </h3>
                            <p className="text-lg opacity-90 max-w-2xl mx-auto">
                                {isRTL
                                    ? 'باستخدام شناشيل، فإنك تقر بأنك قد قرأت وفهمت سياسة الخصوصية هذه وتوافق على معالجة بياناتك وفقاً للشروط المذكورة أعلاه.'
                                    : 'By using Shanashel, you acknowledge that you have read and understood this Privacy Policy and agree to the processing of your data according to the terms outlined above.'
                                }
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            <style jsx>{`
                @keyframes fade-in-up {
                    from {
                        opacity: 0;
                        transform: translateY(30px);
                    }
                    to {
                        opacity: 1;
                        transform: translateY(0);
                    }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.8s ease-out forwards;
                }
                .fade-in-section {
                    opacity: 0;
                    transform: translateY(30px);
                }
                .prose {
                    max-width: none;
                }
            `}</style>
        </div>
    )
}