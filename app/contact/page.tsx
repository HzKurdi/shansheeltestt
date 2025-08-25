'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

export default function ContactPage() {
    const { t, isRTL } = useLanguage()
    const [activeTab, setActiveTab] = useState('contact')
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        type: 'general'
    })
    const [isSubmitting, setIsSubmitting] = useState(false)
    const [submitStatus, setSubmitStatus] = useState<'idle' | 'success' | 'error'>('idle')

    // Scroll-triggered animations
    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('animate-fade-in-up')
                    }
                })
            },
            { threshold: 0.1 }
        )

        document.querySelectorAll('.fade-in-section').forEach((el) => {
            observer.observe(el)
        })

        return () => observer.disconnect()
    }, [])

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        })
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()
        setIsSubmitting(true)

        // Simulate form submission
        setTimeout(() => {
            setIsSubmitting(false)
            setSubmitStatus('success')
            setFormData({
                name: '',
                email: '',
                phone: '',
                subject: '',
                message: '',
                type: 'general'
            })

            setTimeout(() => setSubmitStatus('idle'), 5000)
        }, 2000)
    }

    const contactMethods = [
        {
            icon: '📞',
            title: isRTL ? 'اتصل بنا' : 'Call Us',
            value: '+964 780 055 7700',
            description: isRTL ? 'متاح 24/7 لخدمتك' : 'Available 24/7 to serve you',
            action: 'tel:+9647800557700'
        },
        {
            icon: '📧',
            title: isRTL ? 'راسلنا' : 'Email Us',
            value: 'info@shanashel.com',
            description: isRTL ? 'سنرد خلال 24 ساعة' : 'We respond within 24 hours',
            action: 'mailto:info@shanashel.com'
        },
        {
            icon: '📍',
            title: isRTL ? 'زرنا' : 'Visit Us',
            value: isRTL ? 'بغداد، العراق' : 'Baghdad, Iraq',
            description: isRTL ? 'مكتبنا الرئيسي' : 'Our main office',
            action: '#'
        },
        {
            icon: '💬',
            title: isRTL ? 'دردشة مباشرة' : 'Live Chat',
            value: isRTL ? 'دردشة فورية' : 'Instant Chat',
            description: isRTL ? 'متاح من 8 صباحاً - 10 مساءً' : 'Available 8 AM - 10 PM',
            action: '#'
        }
    ]

    const faqItems = [
        {
            question: isRTL ? 'كيف يمكنني البحث عن عقار؟' : 'How can I search for a property?',
            answer: isRTL
                ? 'يمكنك استخدام شريط البحث في الصفحة الرئيسية للبحث بالموقع، النوع، أو السعر. كما يمكنك استخدام الفلاتر المتقدمة لتضييق نتائج البحث.'
                : 'You can use the search bar on the homepage to search by location, type, or price. You can also use advanced filters to narrow down your search results.'
        },
        {
            question: isRTL ? 'كيف يمكنني نشر عقاري؟' : 'How can I list my property?',
            answer: isRTL
                ? 'قم بإنشاء حساب مجاني، ثم اضغط على "إضافة عقار" واتبع الخطوات البسيطة لرفع الصور وإدخال التفاصيل. سيتم مراجعة العقار خلال 24 ساعة.'
                : 'Create a free account, then click "Add Property" and follow the simple steps to upload photos and enter details. Your property will be reviewed within 24 hours.'
        },
        {
            question: isRTL ? 'هل الخدمة مجانية؟' : 'Is the service free?',
            answer: isRTL
                ? 'البحث عن العقارات مجاني تماماً. بالنسبة لأصحاب العقارات، نوفر باقات مختلفة تناسب احتياجاتك مع فترة تجريبية مجانية.'
                : 'Property search is completely free. For property owners, we offer different packages that suit your needs with a free trial period.'
        },
        {
            question: isRTL ? 'كيف يمكنني التواصل مع صاحب العقار؟' : 'How can I contact a property owner?',
            answer: isRTL
                ? 'يمكنك الاتصال مباشرة أو إرسال رسالة عبر المنصة. جميع بيانات الاتصال محمية ومؤمنة.'
                : 'You can call directly or send a message through the platform. All contact information is protected and secure.'
        },
        {
            question: isRTL ? 'هل يمكنني حفظ العقارات المفضلة؟' : 'Can I save favorite properties?',
            answer: isRTL
                ? 'نعم، قم بإنشاء حساب وستتمكن من حفظ العقارات المفضلة والحصول على إشعارات عند توفر عقارات مشابهة.'
                : 'Yes, create an account and you\'ll be able to save favorite properties and get notifications when similar properties become available.'
        },
        {
            question: isRTL ? 'كيف يمكنني تحميل التطبيق؟' : 'How can I download the app?',
            answer: isRTL
                ? 'التطبيق متاح على App Store و Google Play. ابحث عن "شناشيل" أو استخدم الروابط في موقعنا.'
                : 'The app is available on App Store and Google Play. Search for "Shanashel" or use the links on our website.'
        }
    ]

    const userGuideSteps = [
        {
            step: 1,
            title: isRTL ? 'إنشاء حساب' : 'Create Account',
            description: isRTL
                ? 'قم بإنشاء حساب مجاني باستخدام البريد الإلكتروني أو رقم الهاتف'
                : 'Create a free account using email or phone number',
            icon: '👤'
        },
        {
            step: 2,
            title: isRTL ? 'البحث والاستكشاف' : 'Search & Explore',
            description: isRTL
                ? 'استخدم محرك البحث المتقدم للعثور على العقارات المناسبة لك'
                : 'Use our advanced search engine to find properties that suit you',
            icon: '🔍'
        },
        {
            step: 3,
            title: isRTL ? 'حفظ المفضلة' : 'Save Favorites',
            description: isRTL
                ? 'احفظ العقارات التي تعجبك واحصل على إشعارات للعقارات المشابهة'
                : 'Save properties you like and get notifications for similar properties',
            icon: '❤️'
        },
        {
            step: 4,
            title: isRTL ? 'التواصل والمعاينة' : 'Contact & View',
            description: isRTL
                ? 'تواصل مع أصحاب العقارات وحدد مواعيد المعاينة'
                : 'Contact property owners and schedule viewings',
            icon: '📞'
        }
    ]

    return (
        <div className={`min-h-screen bg-white ${isRTL ? 'text-right' : 'text-left'}`}>
            {/* Hero Section */}
            <section className="relative py-20 bg-gradient-to-br from-green-50 to-teal-50 overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center fade-in-section">
                        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-900">
                            {isRTL ? 'تواصل معنا' : 'Contact Us'}
                        </h1>
                        <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-8">
                            {isRTL
                                ? 'نحن هنا لمساعدتك في كل خطوة من رحلتك العقارية. تواصل معنا أو تصفح دليل المستخدم'
                                : 'We\'re here to help you every step of your real estate journey. Contact us or browse our user guide'
                            }
                        </p>

                        {/* Tab Navigation */}
                        <div className="flex justify-center mb-8">
                            <div className="bg-white rounded-2xl p-2 shadow-lg border border-gray-200">
                                <button
                                    onClick={() => setActiveTab('contact')}
                                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${activeTab === 'contact'
                                            ? 'bg-gradient-to-r from-green-500 to-teal-600 text-white shadow-md'
                                            : 'text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    {isRTL ? 'التواصل المباشر' : 'Direct Contact'}
                                </button>
                                <button
                                    onClick={() => setActiveTab('guide')}
                                    className={`px-6 py-3 rounded-xl font-semibold transition-all duration-200 ${activeTab === 'guide'
                                            ? 'bg-gradient-to-r from-green-500 to-teal-600 text-white shadow-md'
                                            : 'text-gray-600 hover:text-gray-900'
                                        }`}
                                >
                                    {isRTL ? 'دليل المستخدم' : 'User Guide'}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Contact Tab */}
            {activeTab === 'contact' && (
                <>
                    {/* Contact Methods */}
                    <section className="py-20 bg-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                                {contactMethods.map((method, index) => (
                                    <div
                                        key={index}
                                        className="fade-in-section text-center bg-gray-50 rounded-3xl p-8 hover:shadow-lg transition-all duration-300 transform hover:scale-105 cursor-pointer"
                                        onClick={() => method.action.startsWith('#') ? null : window.open(method.action)}
                                    >
                                        <div className="text-5xl mb-4">{method.icon}</div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-2">
                                            {method.title}
                                        </h3>
                                        <p className="text-lg font-semibold text-green-600 mb-2">
                                            {method.value}
                                        </p>
                                        <p className="text-gray-600 text-sm">
                                            {method.description}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Contact Form */}
                            <div className="max-w-4xl mx-auto">
                                <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
                                    <div className="bg-gradient-to-r from-green-500 to-teal-600 p-8 text-white text-center">
                                        <h2 className="text-3xl font-bold mb-2">
                                            {isRTL ? 'أرسل لنا رسالة' : 'Send Us a Message'}
                                        </h2>
                                        <p className="text-green-100">
                                            {isRTL ? 'سنرد عليك في أقرب وقت ممكن' : 'We\'ll get back to you as soon as possible'}
                                        </p>
                                    </div>

                                    <form onSubmit={handleSubmit} className="p-8">
                                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                                            <div>
                                                <label className="block text-gray-700 font-semibold mb-2">
                                                    {isRTL ? 'الاسم الكامل' : 'Full Name'} *
                                                </label>
                                                <input
                                                    type="text"
                                                    name="name"
                                                    value={formData.name}
                                                    onChange={handleInputChange}
                                                    required
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                                                    placeholder={isRTL ? 'أدخل اسمك الكامل' : 'Enter your full name'}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-gray-700 font-semibold mb-2">
                                                    {isRTL ? 'البريد الإلكتروني' : 'Email Address'} *
                                                </label>
                                                <input
                                                    type="email"
                                                    name="email"
                                                    value={formData.email}
                                                    onChange={handleInputChange}
                                                    required
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                                                    placeholder={isRTL ? 'أدخل بريدك الإلكتروني' : 'Enter your email address'}
                                                />
                                            </div>
                                        </div>

                                        <div className="grid md:grid-cols-2 gap-6 mb-6">
                                            <div>
                                                <label className="block text-gray-700 font-semibold mb-2">
                                                    {isRTL ? 'رقم الهاتف' : 'Phone Number'}
                                                </label>
                                                <input
                                                    type="tel"
                                                    name="phone"
                                                    value={formData.phone}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                                                    placeholder={isRTL ? 'أدخل رقم هاتفك' : 'Enter your phone number'}
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-gray-700 font-semibold mb-2">
                                                    {isRTL ? 'نوع الاستفسار' : 'Inquiry Type'}
                                                </label>
                                                <select
                                                    name="type"
                                                    value={formData.type}
                                                    onChange={handleInputChange}
                                                    className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                                                >
                                                    <option value="general">{isRTL ? 'استفسار عام' : 'General Inquiry'}</option>
                                                    <option value="property">{isRTL ? 'حول عقار معين' : 'About a Property'}</option>
                                                    <option value="listing">{isRTL ? 'نشر عقار' : 'Property Listing'}</option>
                                                    <option value="technical">{isRTL ? 'مشكلة تقنية' : 'Technical Issue'}</option>
                                                    <option value="partnership">{isRTL ? 'شراكة' : 'Partnership'}</option>
                                                </select>
                                            </div>
                                        </div>

                                        <div className="mb-6">
                                            <label className="block text-gray-700 font-semibold mb-2">
                                                {isRTL ? 'الموضوع' : 'Subject'} *
                                            </label>
                                            <input
                                                type="text"
                                                name="subject"
                                                value={formData.subject}
                                                onChange={handleInputChange}
                                                required
                                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200"
                                                placeholder={isRTL ? 'أدخل موضوع الرسالة' : 'Enter message subject'}
                                            />
                                        </div>

                                        <div className="mb-8">
                                            <label className="block text-gray-700 font-semibold mb-2">
                                                {isRTL ? 'الرسالة' : 'Message'} *
                                            </label>
                                            <textarea
                                                name="message"
                                                value={formData.message}
                                                onChange={handleInputChange}
                                                required
                                                rows={6}
                                                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:border-green-500 focus:ring-2 focus:ring-green-200 transition-all duration-200 resize-none"
                                                placeholder={isRTL ? 'اكتب رسالتك هنا...' : 'Write your message here...'}
                                            />
                                        </div>

                                        <div className="text-center">
                                            <button
                                                type="submit"
                                                disabled={isSubmitting}
                                                className={`px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200 transform ${isSubmitting
                                                        ? 'bg-gray-400 cursor-not-allowed'
                                                        : 'bg-gradient-to-r from-green-500 to-teal-600 hover:from-green-600 hover:to-teal-700 hover:scale-105'
                                                    } text-white shadow-lg`}
                                            >
                                                {isSubmitting ? (
                                                    <div className="flex items-center gap-3">
                                                        <div className="animate-spin rounded-full h-5 w-5 border-t-2 border-white border-solid"></div>
                                                        {isRTL ? 'جاري الإرسال...' : 'Sending...'}
                                                    </div>
                                                ) : (
                                                    isRTL ? 'إرسال الرسالة' : 'Send Message'
                                                )}
                                            </button>

                                            {submitStatus === 'success' && (
                                                <div className="mt-4 p-4 bg-green-100 text-green-700 rounded-xl">
                                                    ✅ {isRTL ? 'تم إرسال رسالتك بنجاح! سنتواصل معك قريباً.' : 'Your message has been sent successfully! We\'ll contact you soon.'}
                                                </div>
                                            )}
                                        </div>
                                    </form>
                                </div>
                            </div>
                        </div>
                    </section>
                </>
            )}

            {/* User Guide Tab */}
            {activeTab === 'guide' && (
                <>
                    {/* Getting Started Steps */}
                    <section className="py-20 bg-white">
                        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="text-center mb-16 fade-in-section">
                                <h2 className="text-4xl font-bold mb-6 text-gray-900">
                                    {isRTL ? 'كيف تبدأ مع شناشيل' : 'Getting Started with Shanashel'}
                                </h2>
                                <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                                    {isRTL
                                        ? 'دليل سريع للبدء في استخدام منصة شناشيل والاستفادة من جميع الميزات'
                                        : 'A quick guide to start using Shanashel platform and take advantage of all features'
                                    }
                                </p>
                            </div>

                            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
                                {userGuideSteps.map((step, index) => (
                                    <div
                                        key={index}
                                        className="fade-in-section text-center bg-gradient-to-br from-green-50 to-teal-50 rounded-3xl p-8 hover:shadow-lg transition-all duration-300 transform hover:scale-105"
                                    >
                                        <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white font-bold text-xl mx-auto mb-4">
                                            {step.step}
                                        </div>
                                        <div className="text-4xl mb-4">{step.icon}</div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                                            {step.title}
                                        </h3>
                                        <p className="text-gray-600">
                                            {step.description}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* FAQ Section */}
                    <section className="py-20 bg-gray-50">
                        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                            <div className="text-center mb-16 fade-in-section">
                                <h2 className="text-4xl font-bold mb-6 text-gray-900">
                                    {isRTL ? 'الأسئلة الشائعة' : 'Frequently Asked Questions'}
                                </h2>
                                <p className="text-xl text-gray-600">
                                    {isRTL
                                        ? 'إجابات على أكثر الأسئلة شيوعاً حول استخدام شناشيل'
                                        : 'Answers to the most common questions about using Shanashel'
                                    }
                                </p>
                            </div>

                            <div className="space-y-6">
                                {faqItems.map((item, index) => (
                                    <div
                                        key={index}
                                        className="fade-in-section bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden"
                                    >
                                        <div className="p-6">
                                            <h3 className="text-xl font-bold text-gray-900 mb-3 flex items-center gap-3">
                                                <span className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center text-white text-sm font-bold">
                                                    {index + 1}
                                                </span>
                                                {item.question}
                                            </h3>
                                            <p className="text-gray-600 leading-relaxed pl-11">
                                                {item.answer}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* Download Apps Section */}
                    <section className="py-20 bg-gradient-to-r from-green-600 to-teal-600">
                        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                            <div className="fade-in-section text-white">
                                <div className="text-6xl mb-6">📱</div>
                                <h2 className="text-4xl font-bold mb-6">
                                    {isRTL ? 'حمّل التطبيق الآن' : 'Download the App Now'}
                                </h2>
                                <p className="text-xl mb-8 opacity-90">
                                    {isRTL
                                        ? 'احصل على أفضل تجربة مع تطبيق شناشيل للهاتف المحمول'
                                        : 'Get the best experience with Shanashel mobile app'
                                    }
                                </p>
                                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                                    <a
                                        href="https://apps.apple.com/us/app/shanashel-%D8%B4%D9%86%D8%A7%D8%B4%D9%8A%D9%84/id6744299567"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center bg-black text-white px-6 py-4 rounded-2xl hover:bg-gray-800 transition-all duration-200 transform hover:scale-105"
                                    >
                                        <svg className="w-8 h-8 mr-3" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z" />
                                        </svg>
                                        <div className="text-left">
                                            <div className="text-sm opacity-80">
                                                {isRTL ? 'حمّل من' : 'Download on the'}
                                            </div>
                                            <div className="text-lg font-semibold">App Store</div>
                                        </div>
                                    </a>
                                    <a
                                        href="https://play.google.com/store/apps/details?id=com.shanasheel.app"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="flex items-center justify-center bg-white text-green-600 px-6 py-4 rounded-2xl hover:bg-gray-100 transition-all duration-200 transform hover:scale-105"
                                    >
                                        <svg className="w-8 h-8 mr-3" fill="currentColor" viewBox="0 0 24 24">
                                            <path d="M3 20.5v-17c0-.35.19-.68.49-.86L12.81 12 3.49 21.36c-.3-.18-.49-.51-.49-.86M13.69 12.93L16.4 15.1c.48.26.81.56.81.9 0 .33-.33.63-.81.9l-2.71 2.17-1.24-1.24 2.24-1.79v-.09L13.69 12.93M13.69 11.07l1 1-2.24-1.79v-.09l2.24-1.79 1.24 1.24-2.71 2.17c-.48.26-.81.56-.81.9 0 .33.33.63.81.9M20.5 3v17c0 .35-.19.68-.49.86L11.19 12l8.82-8.64c.3.18.49.51.49.86" />
                                        </svg>
                                        <div className="text-left">
                                            <div className="text-sm opacity-80">
                                                {isRTL ? 'احصل عليه من' : 'Get it on'}
                                            </div>
                                            <div className="text-lg font-semibold">Google Play</div>
                                        </div>
                                    </a>
                                </div>
                            </div>
                        </div>
                    </section>
                </>
            )}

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
            `}</style>
        </div>
    )
}