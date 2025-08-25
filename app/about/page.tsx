'use client'

import { useState, useEffect } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

export default function AboutPage() {
    const { t, isRTL } = useLanguage()
    const [activeSection, setActiveSection] = useState(0)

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

    const stats = [
        {
            number: '50,000+',
            label: isRTL ? 'عقار مُدرج' : 'Properties Listed',
            icon: '🏠'
        },
        {
            number: '100,000+',
            label: isRTL ? 'مستخدم راض' : 'Happy Users',
            icon: '👥'
        },
        {
            number: '18',
            label: isRTL ? 'محافظة عراقية' : 'Iraqi Governorates',
            icon: '📍'
        },
        {
            number: '2020',
            label: isRTL ? 'سنة التأسيس' : 'Founded',
            icon: '🚀'
        }
    ]

    const values = [
        {
            title: isRTL ? 'الثقة والشفافية' : 'Trust & Transparency',
            description: isRTL
                ? 'نؤمن بالشفافية الكاملة في جميع معاملاتنا العقارية، مما يضمن الثقة بين المشترين والبائعين.'
                : 'We believe in complete transparency in all our real estate transactions, ensuring trust between buyers and sellers.',
            icon: '🤝'
        },
        {
            title: isRTL ? 'التكنولوجيا المتقدمة' : 'Advanced Technology',
            description: isRTL
                ? 'نستخدم أحدث التقنيات لتوفير تجربة استخدام سلسة ومتطورة في البحث عن العقارات.'
                : 'We utilize cutting-edge technology to provide a seamless and advanced user experience in property search.',
            icon: '💻'
        },
        {
            title: isRTL ? 'الخدمة المتميزة' : 'Exceptional Service',
            description: isRTL
                ? 'فريقنا متاح على مدار الساعة لتقديم الدعم والمساعدة في رحلتك للعثور على المنزل المثالي.'
                : 'Our team is available 24/7 to provide support and assistance in your journey to find the perfect home.',
            icon: '⭐'
        }
    ]

    const timeline = [
        {
            year: '2020',
            title: isRTL ? 'تأسيس شناشيل' : 'Shanashel Founded',
            description: isRTL
                ? 'انطلقت شناشيل كمنصة رقمية رائدة لخدمات العقارات في العراق'
                : 'Shanashel launched as a pioneering digital platform for real estate services in Iraq'
        },
        {
            year: '2021',
            title: isRTL ? 'التوسع الرقمي' : 'Digital Expansion',
            description: isRTL
                ? 'توسيع الخدمات لجميع المحافظات العراقية وتعزيز الوجود الرقمي'
                : 'Service expansion to all Iraqi governorates and enhanced digital presence'
        },
        {
            year: '2022',
            title: isRTL ? 'الشراكات الاستراتيجية' : 'Strategic Partnerships',
            description: isRTL
                ? 'إبرام شراكات مع أكبر شركات التطوير العقاري في العراق'
                : 'Establishing partnerships with major real estate development companies in Iraq'
        },
        {
            year: '2023',
            title: isRTL ? 'القيادة السوقية' : 'Market Leadership',
            description: isRTL
                ? 'أصبحت شناشيل المنصة الرائدة للعقارات في العراق والمنطقة'
                : 'Shanashel became the leading real estate platform in Iraq and the region'
        },
        {
            year: '2024',
            title: isRTL ? 'إطلاق التطبيقات المحمولة' : 'Mobile Apps Launch',
            description: isRTL
                ? 'أطلقنا تطبيقاتنا المحمولة لنمنح مستخدمينا أفضل تجربة بسهولة ويسر'
                : 'We launched our mobile applications to give our users the best experience with ease'
        }
    ]

    return (
        <div className={`min-h-screen bg-white ${isRTL ? 'text-right' : 'text-left'}`}>
            {/* Hero Section */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                <div
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat"
                    style={{
                        backgroundImage: "url('https://images.pexels.com/photos/26974755/pexels-photo-26974755/free-photo-of-skyscrapers-in-baghdad-during-sunset.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1')"
                    }}
                >
                    <div className="absolute inset-0 bg-gradient-to-r from-green-900/80 to-teal-900/60"></div>
                </div>

                <div className="relative z-10 text-center text-white px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto">
                    <div className="fade-in-section">
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
                            {isRTL ? (
                                <>
                                    <span className="block text-green-400">شناشيل</span>
                                    <span className="block text-2xl md:text-4xl font-normal mt-4">نكهة عراقية أصيلة</span>
                                </>
                            ) : (
                                <>
                                    <span className="block text-green-400">Shanashel</span>
                                    <span className="block text-2xl md:text-4xl font-normal mt-4">Authentic Iraqi Flavor</span>
                                </>
                            )}
                        </h1>
                        <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto leading-relaxed">
                            {isRTL
                                ? 'منصة عقارية رائدة تمزج عراقة التراث العراقي مع التكنولوجيا الحديثة لتوفير أفضل تجربة عقارية في المنطقة.'
                                : 'A leading real estate platform that blends the authenticity of Iraqi heritage with modern technology to provide the best real estate experience in the region.'
                            }
                        </p>
                    </div>
                </div>

                {/* Floating Elements */}
                <div className={`absolute top-1/4 ${isRTL ? 'right-8' : 'left-8'} hidden lg:block`}>
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 animate-float">
                        <div className="text-white text-center">
                            <div className="text-3xl mb-2">🏛️</div>
                            <div className="text-lg font-bold text-green-400">
                                {isRTL ? 'تراث عريق' : 'Rich Heritage'}
                            </div>
                        </div>
                    </div>
                </div>

                <div className={`absolute top-1/3 ${isRTL ? 'left-8' : 'right-8'} hidden lg:block`}>
                    <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20 animate-float-delayed">
                        <div className="text-white text-center">
                            <div className="text-3xl mb-2">🚀</div>
                            <div className="text-lg font-bold text-teal-400">
                                {isRTL ? 'تقنية متطورة' : 'Modern Tech'}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-20 bg-gradient-to-r from-green-50 to-teal-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        {stats.map((stat, index) => (
                            <div
                                key={index}
                                className="text-center fade-in-section bg-white rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                            >
                                <div className="text-4xl mb-3">{stat.icon}</div>
                                <div className="text-3xl md:text-4xl font-bold text-green-600 mb-2">
                                    {stat.number}
                                </div>
                                <div className="text-gray-600 font-medium">
                                    {stat.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Our Story Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid lg:grid-cols-2 gap-16 items-center">
                        <div className="fade-in-section">
                            <h2 className="text-4xl md:text-5xl font-bold mb-8 text-gray-900">
                                {isRTL ? 'قصتنا' : 'Our Story'}
                            </h2>
                            <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                                <p>
                                    {isRTL
                                        ? 'شناشيل نكهة عراقية أصيلة جاءت تمزج عراقة بيوت أهلنا في الماضي مع التطور التكنولوجي الحديث ليكون هناك موقع إلكتروني ذهبي يُعبر عن "ريحة أهلنا" في عالم العقارات والبيوت.'
                                        : 'Shanashel is an authentic Iraqi essence that blends the heritage of our people\'s homes from the past with modern technological development, creating a golden digital platform that expresses the "scent of our people" in the world of real estate and homes.'
                                    }
                                </p>
                                <p>
                                    {isRTL
                                        ? 'شناشيل هي منصة إلكترونية صُممت لتحاكي عالم العقارات في العراق، فهي تجمع الباحث عن العقار مع بائع العقار لأن شناشيل تدرك أن أهم الاستثمار على الأرض هو استثمار الأرض.'
                                        : 'Shanashel is an electronic platform designed to simulate the real estate world in Iraq. It brings property seekers together with property sellers because Shanashel realizes that the most important investment on earth is investing in land.'
                                    }
                                </p>
                                <p className="text-green-600 font-semibold text-xl">
                                    {isRTL
                                        ? 'في مجال العقارات في العراق والشرق الأوسط، شناشيل ملكك!'
                                        : 'In real estate business in Iraq and the Middle East, Shanashel is all yours!'
                                    }
                                </p>
                            </div>
                        </div>

                        <div className="fade-in-section">
                            <div className="relative">
                                <div className="bg-gradient-to-br from-green-500 to-teal-600 rounded-3xl p-8 text-white shadow-2xl">
                                    <div className="text-6xl mb-6 text-center">🏛️</div>
                                    <h3 className="text-2xl font-bold mb-4 text-center">
                                        {isRTL ? 'رؤيتنا' : 'Our Vision'}
                                    </h3>
                                    <p className="text-lg text-center">
                                        {isRTL
                                            ? 'أن نكون المنصة الرائدة للعقارات في العراق والمنطقة، نجمع بين الأصالة والحداثة لخدمة احتياجات عملائنا.'
                                            : 'To be the leading real estate platform in Iraq and the region, combining authenticity and modernity to serve our clients\' needs.'
                                        }
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 fade-in-section">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                            {isRTL ? 'قيمنا' : 'Our Values'}
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            {isRTL
                                ? 'القيم التي نؤمن بها والتي تقود عملنا يومياً نحو تحقيق أهدافنا'
                                : 'The values we believe in that guide our daily work towards achieving our goals'
                            }
                        </p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="fade-in-section bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
                            >
                                <div className="text-5xl mb-6 text-center">{value.icon}</div>
                                <h3 className="text-2xl font-bold mb-4 text-gray-900 text-center">
                                    {value.title}
                                </h3>
                                <p className="text-gray-600 text-center leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16 fade-in-section">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6 text-gray-900">
                            {isRTL ? 'رحلتنا' : 'Our Journey'}
                        </h2>
                        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                            {isRTL
                                ? 'معالم مهمة في مسيرة شناشيل نحو ريادة السوق العقاري'
                                : 'Important milestones in Shanashel\'s journey towards real estate market leadership'
                            }
                        </p>
                    </div>

                    <div className="relative">
                        <div className={`absolute ${isRTL ? 'right-1/2' : 'left-1/2'} transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-green-500 to-teal-600 rounded-full`}></div>

                        {timeline.map((item, index) => (
                            <div
                                key={index}
                                className={`relative flex items-center mb-16 fade-in-section ${index % 2 === 0
                                    ? (isRTL ? 'flex-row-reverse' : 'flex-row')
                                    : (isRTL ? 'flex-row' : 'flex-row-reverse')
                                    }`}
                            >
                                <div className={`w-1/2 ${index % 2 === 0 ? (isRTL ? 'pl-16' : 'pr-16') : (isRTL ? 'pr-16' : 'pl-16')}`}>
                                    <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100">
                                        <div className="text-2xl font-bold text-green-600 mb-2">
                                            {item.year}
                                        </div>
                                        <h3 className="text-xl font-bold text-gray-900 mb-3">
                                            {item.title}
                                        </h3>
                                        <p className="text-gray-600">
                                            {item.description}
                                        </p>
                                    </div>
                                </div>

                                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-gradient-to-r from-green-500 to-teal-600 rounded-full border-4 border-white shadow-lg"></div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-green-600 to-teal-600">
                <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
                    <div className="fade-in-section text-white">
                        <h2 className="text-4xl md:text-5xl font-bold mb-6">
                            {isRTL ? 'انضم إلى عائلة شناشيل' : 'Join the Shanashel Family'}
                        </h2>
                        <p className="text-xl mb-8 opacity-90">
                            {isRTL
                                ? 'اكتشف آلاف العقارات المميزة واعثر على منزل أحلامك معنا'
                                : 'Discover thousands of exceptional properties and find your dream home with us'
                            }
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4 justify-center">
                            <button className="bg-white text-green-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-200 transform hover:scale-105">
                                {isRTL ? 'ابدأ البحث الآن' : 'Start Searching Now'}
                            </button>
                            <button className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-green-600 transition-all duration-200">
                                {isRTL ? 'تواصل معنا' : 'Contact Us'}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            <style jsx>{`
                @keyframes float {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-10px); }
                }
                @keyframes float-delayed {
                    0%, 100% { transform: translateY(0px); }
                    50% { transform: translateY(-15px); }
                }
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
                .animate-float {
                    animation: float 3s ease-in-out infinite;
                }
                .animate-float-delayed {
                    animation: float-delayed 3s ease-in-out infinite 1s;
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