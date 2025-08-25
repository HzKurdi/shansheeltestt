'use client'

import { createContext, useContext, useState, ReactNode, useEffect } from 'react'

export type Locale = 'en' | 'ar'

const translations = {
    en: {
        nav: {
            home: "Home",
            properties: "Properties",
            about: "About",
            services: "Services",
            contact: "Contact",
            privacy: "Privacy"
        },
        hero: {
            title: "Find Your",
            titleHighlight: "Dream Home",
            location: "in Iraq",
            subtitle: "Discover premium properties with Iraq's most trusted real estate agency",
            browseProperties: "Browse Properties",
            downloadApp: "Download App"
        },
        services: {
            title: "Our Services",
            subtitle: "Comprehensive real estate solutions tailored to meet all your property needs in Iraq",
            propertySales: {
                title: "Property Sales",
                description: "Find your dream home with our extensive portfolio of residential and commercial properties for sale.",
                features: ["Residential Properties", "Commercial Real Estate", "Investment Opportunities"]
            },
            propertyRentals: {
                title: "Property Rentals",
                description: "Flexible rental solutions for both short-term and long-term accommodation needs.",
                features: ["Short-term Rentals", "Long-term Leases", "Corporate Housing"]
            },
            propertyManagement: {
                title: "Property Management",
                description: "Professional property management services to maximize your investment returns.",
                features: ["Tenant Screening", "Maintenance Services", "Financial Reporting"]
            },
            investmentConsulting: {
                title: "Investment Consulting",
                description: "Expert advice on real estate investments and market analysis in Iraq.",
                features: ["Market Analysis", "Investment Strategies", "Risk Assessment"]
            },
            legalServices: {
                title: "Legal Services",
                description: "Comprehensive legal support for all your real estate transactions and documentation.",
                features: ["Contract Review", "Title Verification", "Legal Compliance"]
            },
            customerSupport: {
                title: "24/7 Support",
                description: "Round-the-clock customer support to assist you with all your real estate needs.",
                features: ["Phone Support", "WhatsApp Assistance", "Emergency Services"]
            },
            cta: {
                title: "Ready to Get Started?",
                subtitle: "Contact us today to discuss your real estate needs",
                button: "Contact Us Now"
            }
        },
        featuredProperties: {
            popular: {
                title: "Popular Properties",
                subtitle: "Discover our most viewed and highly-rated properties"
            },
            recommended: {
                title: "Recommended Properties",
                subtitle: "Handpicked properties we think you'll love"
            },
            viewAll: "View All Properties"
        },
        footer: {
            description: "Licensed real estate agency in Baghdad, Iraq",
            address: "Baghdad, Al-Qadisiyah, Near Qahtan Square",
            buildingInfo: "Building 484/3, Floor 2, Office 7",
            quickLinks: "Quick Links",
            downloadApp: "Download App",
            appStore: "App Store",
            googlePlay: "Google Play",
            appStoreText: "Download on the",
            googlePlayText: "Get it on",
            copyright: "2025 Shanashel. All rights reserved."
        },
        chatbot: {
            title: "AI Search Assistant",
            subtitle: "Let me help you find your perfect property",
            welcome: "Hello! 👋 How can I help you find your perfect property?",
            startSearch: "🚀 Start Search",
            propertyType: "🏠 What type of property are you looking for?",
            apartment: "🏢 Apartment",
            house: "🏠 House",
            villa: "🏰 Villa",
            anyType: "❓ Any Type",
            offerType: "💰 Do you want to buy or rent?",
            buy: "💵 Buy",
            rent: "🔑 Rent",
            either: "❓ Either",
            priceRange: "💎 What price range do you prefer?",
            priceLow: "💚 ≤ 100M IQD",
            priceMedium: "💛 100M-250M IQD",
            priceHigh: "🧡 250M-500M IQD",
            priceLuxury: "❤️ ≥ 500M IQD",
            anyPrice: "❓ Any Price",
            location: "📍 Do you have a specific location preference?",
            baghdad: "🏛️ Baghdad",
            basra: "🌊 Basra",
            anywhere: "🌍 Anywhere",
            final: "🎉 Excellent! Based on your choices, here's your search summary:",
            showResults: "🔍 Show Results",
            startOver: "🔄 Start Over",
            searching: "🔍 Searching for suitable properties...",
            selectedFilters: "🎯 Selected Filters:",
            reset: "🔄 Reset",
            close: "Close"
        },
        auth: {
            becomeMember: "Become a Member",
            joinFamily: "Join Our Family",
            login: "Login",
            register: "Register",
            phoneNumber: "Phone Number",
            password: "Password",
            confirmPassword: "Confirm Password",
            firstName: "First Name",
            lastName: "Last Name",
            countryCode: "Country Code",
            birthDate: "Birth Date",
            gender: "Gender",
            male: "Male",
            female: "Female",
            acceptTerms: "I accept the terms and conditions",
            sendOtp: "Send OTP",
            verifyOtp: "Verify OTP",
            otpCode: "OTP Code",
            resendOtp: "Resend OTP",
            forgotPassword: "Forgot Password?",
            dontHaveAccount: "Don't have an account?",
            alreadyHaveAccount: "Already have an account?",
            signUp: "Sign Up",
            signIn: "Sign In",
            logout: "Logout",
            profile: "Profile",
            welcome: "Welcome",
            invalidPhone: "Please enter a valid phone number",
            invalidOtp: "Please enter a valid OTP code",
            passwordMismatch: "Passwords do not match",
            requiredField: "This field is required",
            otpSent: "OTP sent successfully",
            otpVerified: "OTP verified successfully",
            loginSuccess: "Login successful",
            registerSuccess: "Registration successful",
            errorOccurred: "An error occurred",
            tryAgain: "Please try again"
        }
    },
    ar: {
        nav: {
            home: "الرئيسية",
            properties: "العقارات",
            about: "من نحن",
            services: "خدماتنا",
            contact: "اتصل بنا",
            privacy: "الخصوصية"
        },
        hero: {
            title: "اعثر على",
            titleHighlight: "منزل أحلامك",
            location: "في العراق",
            subtitle: "اكتشف العقارات المميزة مع أكثر وكالة عقارية موثوقة في العراق",
            browseProperties: "تصفح العقارات",
            downloadApp: "تحميل التطبيق"
        },
        services: {
            title: "خدماتنا",
            subtitle: "حلول عقارية شاملة مصممة لتلبية جميع احتياجاتك العقارية في العراق",
            propertySales: {
                title: "بيع العقارات",
                description: "اعثر على منزل أحلامك مع محفظتنا الواسعة من العقارات السكنية والتجارية للبيع.",
                features: ["العقارات السكنية", "العقارات التجارية", "فرص الاستثمار"]
            },
            propertyRentals: {
                title: "إيجار العقارات",
                description: "حلول إيجارية مرنة للاحتياجات السكنية قصيرة وطويلة المدى.",
                features: ["الإيجار قصير المدى", "الإيجار طويل المدى", "السكن المؤسسي"]
            },
            propertyManagement: {
                title: "إدارة العقارات",
                description: "خدمات إدارة عقارية احترافية لتعظيم عوائد استثمارك.",
                features: ["فحص المستأجرين", "خدمات الصيانة", "التقارير المالية"]
            },
            investmentConsulting: {
                title: "الاستشارات الاستثمارية",
                description: "نصائح خبراء حول الاستثمارات العقارية وتحليل السوق في العراق.",
                features: ["تحليل السوق", "الاستراتيجيات الاستثمارية", "تقييم المخاطر"]
            },
            legalServices: {
                title: "الخدمات القانونية",
                description: "دعم قانوني شامل لجميع معاملاتك العقارية ومستنداتك.",
                features: ["مراجعة العقود", "التحقق من الملكية", "الامتثال القانوني"]
            },
            customerSupport: {
                title: "الدعم 24/7",
                description: "دعم العملاء على مدار الساعة لمساعدتك في جميع احتياجاتك العقارية.",
                features: ["الدعم الهاتفي", "مساعدة الواتساب", "الخدمات الطارئة"]
            },
            cta: {
                title: "هل أنت مستعد للبدء؟",
                subtitle: "اتصل بنا اليوم لمناقشة احتياجاتك العقارية",
                button: "اتصل بنا الآن"
            }
        },
        featuredProperties: {
            popular: {
                title: "العقارات الشائعة",
                subtitle: "اكتشف أكثر العقارات المشاهدة والتصنيفات العالية"
            },
            recommended: {
                title: "العقارات الموصى بها",
                subtitle: "العقارات المختارة على ما يرام لك"
            },
            viewAll: "عرض جميع العقارات"
        },
        footer: {
            description: "وكالة عقارية مرخصة في بغداد، العراق",
            address: "بغداد، القادسية، قرب ساحة قحطان",
            buildingInfo: "بناية رقم 484/3، الطابق الثاني، مكتب رقم 7",
            quickLinks: "روابط سريعة",
            downloadApp: "تحميل التطبيق",
            appStore: "آب ستور",
            googlePlay: "جوجل بلاي",
            appStoreText: "حمل من",
            googlePlayText: "احصل عليه من",
            copyright: "2025 شناشيل. جميع الحقوق محفوظة."
        },
        chatbot: {
            title: "مساعد البحث الذكي",
            subtitle: "دعني أساعدك في العثور على العقار المثالي",
            welcome: "مرحباً! 👋 كيف يمكنني مساعدتك في العثور على العقار المثالي؟",
            startSearch: "🚀 بدء البحث",
            propertyType: "🏠 ما نوع العقار الذي تبحث عنه؟",
            apartment: "🏢 شقة",
            house: "🏠 منزل",
            villa: "🏰 فيلا",
            anyType: "❓ أي نوع",
            offerType: "💰 هل تريد شراء أم إيجار؟",
            buy: "💵 شراء",
            rent: "🔑 إيجار",
            either: "❓ أي منهما",
            priceRange: "💎 ما نطاق السعر الذي تفضله؟",
            priceLow: "💚 ≤ 100 مليون دينار",
            priceMedium: "💛 100-250 مليون دينار",
            priceHigh: "🧡 250-500 مليون دينار",
            priceLuxury: "❤️ ≥ 500 مليون دينار",
            anyPrice: "❓ أي سعر",
            location: "📍 هل لديك تفضيل موقع محدد؟",
            baghdad: "🏛️ بغداد",
            basra: "🌊 البصرة",
            anywhere: "🌍 في أي مكان",
            final: "🎉 ممتاز! بناءً على اختياراتك، إليك ملخص البحث:",
            showResults: "🔍 عرض النتائج",
            startOver: "🔄 إعادة البدء",
            searching: "🔍 البحث عن العقارات المناسبة...",
            selectedFilters: "🎯 المرشحات المحددة:",
            reset: "🔄 إعادة تعيين",
            close: "إغلاق"
        },
        auth: {
            becomeMember: "انضم إلينا",
            joinFamily: "انضم إلى عائلتنا",
            login: "تسجيل الدخول",
            register: "التسجيل",
            phoneNumber: "رقم الهاتف",
            password: "كلمة المرور",
            confirmPassword: "تأكيد كلمة المرور",
            firstName: "الاسم الأول",
            lastName: "اسم العائلة",
            countryCode: "رمز الدولة",
            birthDate: "تاريخ الميلاد",
            gender: "الجنس",
            male: "ذكر",
            female: "أنثى",
            acceptTerms: "أوافق على الشروط والأحكام",
            sendOtp: "إرسال رمز التحقق",
            verifyOtp: "التحقق من رمز التحقق",
            otpCode: "رمز التحقق",
            resendOtp: "إعادة إرسال رمز التحقق",
            forgotPassword: "نسيت كلمة المرور؟",
            dontHaveAccount: "ليس لديك حساب؟",
            alreadyHaveAccount: "لديك حساب بالفعل؟",
            signUp: "إنشاء حساب",
            signIn: "تسجيل الدخول",
            logout: "تسجيل الخروج",
            profile: "الملف الشخصي",
            welcome: "مرحباً",
            invalidPhone: "يرجى إدخال رقم هاتف صحيح",
            invalidOtp: "يرجى إدخال رمز تحقق صحيح",
            passwordMismatch: "كلمات المرور غير متطابقة",
            requiredField: "هذا الحقل مطلوب",
            otpSent: "تم إرسال رمز التحقق بنجاح",
            otpVerified: "تم التحقق من رمز التحقق بنجاح",
            loginSuccess: "تم تسجيل الدخول بنجاح",
            registerSuccess: "تم التسجيل بنجاح",
            errorOccurred: "حدث خطأ",
            tryAgain: "يرجى المحاولة مرة أخرى"
        }
    }
}

interface LanguageContextType {
    locale: Locale
    setLocale: (locale: Locale) => void
    t: any
    isRTL: boolean
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
    const [locale, setLocale] = useState<Locale>('en')
    const [mounted, setMounted] = useState(false)
    const t = translations[locale] || translations.en
    const isRTL = locale === 'ar'

    useEffect(() => {
        setMounted(true)
    }, [])

    useEffect(() => {
        if (mounted) {
            document.documentElement.lang = locale
            document.documentElement.dir = isRTL ? 'rtl' : 'ltr'
        }
    }, [locale, isRTL, mounted])

    return (
        <LanguageContext.Provider value={{ locale, setLocale, t, isRTL }}>
            {children}
        </LanguageContext.Provider>
    )
}

export function useLanguage() {
    const context = useContext(LanguageContext)
    if (context === undefined) {
        throw new Error('useLanguage must be used within a LanguageProvider')
    }
    return context
}