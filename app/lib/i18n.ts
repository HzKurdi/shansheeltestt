export type Locale = 'en' | 'ar'

export const translations = {
    en: {
        nav: {
            home: "Home",
            about: "About",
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
        }
    },
    ar: {
        nav: {
            home: "الرئيسية",
            about: "من نحن",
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
        }
    }
}

export function getTranslations(locale: Locale) {
    return translations[locale] || translations.en
}