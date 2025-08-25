'use client'

import React, { useState, useEffect } from 'react'
import { useLanguage } from '../../contexts/LanguageContext'
import { useCommonFields } from '../../hooks/useCommonFields'
import { useSearchContext } from '../../contexts/SearchContext'
import { useRouter } from 'next/navigation'

interface ChatMessage {
    id: string
    type: 'user' | 'bot'
    content: string
    timestamp: Date
}

interface ChatOption {
    id: string
    text: string
    action: string
    category?: string
}

interface SearchChatbotProps {
    isVisible: boolean
    onToggle: () => void
    onSearchUpdate: (filters: any) => void
}

export default function SearchChatbot({ isVisible, onToggle, onSearchUpdate }: SearchChatbotProps) {
    const { t, isRTL, locale } = useLanguage()
    const { getFieldName, propertyCategories, propertyStyles, propertyTypes, cities, provinces } = useCommonFields()
    const { setFilters, searchState } = useSearchContext()
    const router = useRouter()
    
    const [messages, setMessages] = useState<ChatMessage[]>([])
    const [currentOptions, setCurrentOptions] = useState<ChatOption[]>([])
    const [selectedFilters, setSelectedFilters] = useState<any>({})
    const [isTyping, setIsTyping] = useState(false)
    const [questionCount, setQuestionCount] = useState(0)
    const [isSearching, setIsSearching] = useState(false)

    // Enhanced chat flow with common fields integration
    const getChatFlow = () => {
        const baseOptions: ChatOption[] = [
            {
                id: 'property-type',
                text: isRTL ? 'أي نوع عقار تبحث عنه؟' : 'What type of property are you looking for?',
                action: 'property-type',
                category: 'property-type'
            },
            {
                id: 'location',
                text: isRTL ? 'في أي منطقة تريد البحث؟' : 'In which area do you want to search?',
                action: 'location',
                category: 'location'
            },
            {
                id: 'budget',
                text: isRTL ? 'ما هو ميزانيتك؟' : 'What is your budget?',
                action: 'budget',
                category: 'budget'
            },
            {
                id: 'quick-search',
                text: isRTL ? 'بحث سريع' : 'Quick Search',
                action: 'quick-search',
                category: 'quick'
            }
        ]

        return baseOptions
    }

    // Get property type options from common fields
    const getPropertyTypeOptions = (): ChatOption[] => {
        if (!propertyTypes || propertyTypes.length === 0) {
            return [
                { id: 'house', text: isRTL ? 'بيت' : 'House', action: 'select-property-type', category: 'house' },
                { id: 'apartment', text: isRTL ? 'شقة' : 'Apartment', action: 'select-property-type', category: 'apartment' },
                { id: 'villa', text: isRTL ? 'فيلا' : 'Villa', action: 'select-property-type', category: 'villa' }
            ]
        }

        return propertyTypes.slice(0, 6).map(type => ({
            id: type.id.toString(),
            text: type.name,
            action: 'select-property-type',
            category: type.id.toString()
        }))
    }

    // Get category options from common fields
    const getCategoryOptions = (): ChatOption[] => {
        if (!propertyCategories || propertyCategories.length === 0) {
            return [
                { id: 'residential', text: isRTL ? 'سكني' : 'Residential', action: 'select-category', category: 'residential' },
                { id: 'commercial', text: isRTL ? 'تجاري' : 'Commercial', action: 'select-category', category: 'commercial' }
            ]
        }

        return propertyCategories.slice(0, 6).map(category => ({
            id: category.id.toString(),
            text: category.name,
            action: 'select-category',
            category: category.id.toString()
        }))
    }

    // Get style options from common fields
    const getStyleOptions = (): ChatOption[] => {
        if (!propertyStyles || propertyStyles.length === 0) {
            return [
                { id: 'modern', text: isRTL ? 'حديث' : 'Modern', action: 'select-style', category: 'modern' },
                { id: 'classic', text: isRTL ? 'كلاسيكي' : 'Classic', action: 'select-style', category: 'classic' },
                { id: 'luxury', text: isRTL ? 'فاخر' : 'Luxury', action: 'select-style', category: 'luxury' }
            ]
        }

        return propertyStyles.slice(0, 6).map(style => ({
            id: style.id.toString(),
            text: style.name,
            action: 'select-style',
            category: style.id.toString()
        }))
    }

    // Get location options from common fields
    const getLocationOptions = (): ChatOption[] => {
        if (!cities || cities.length === 0) {
            return [
                { id: 'baghdad', text: isRTL ? 'بغداد' : 'Baghdad', action: 'select-location', category: 'baghdad' },
                { id: 'basra', text: isRTL ? 'البصرة' : 'Basra', action: 'select-location', category: 'basra' },
                { id: 'mosul', text: isRTL ? 'الموصل' : 'Mosul', action: 'select-location', category: 'mosul' }
            ]
        }

        return cities.slice(0, 6).map(city => ({
            id: city.id.toString(),
            text: city.name,
            action: 'select-location',
            category: city.id.toString()
        }))
    }

    // Get budget options with IQD pricing
    const getBudgetOptions = (): ChatOption[] => {
        return [
            { id: 'low', text: isRTL ? 'منخفض (أقل من 100 مليون د.ع)' : 'Low (Under 100M IQD)', action: 'select-budget', category: 'low' },
            { id: 'medium', text: isRTL ? 'متوسط (100-500 مليون د.ع)' : 'Medium (100M-500M IQD)', action: 'select-budget', category: 'medium' },
            { id: 'high', text: isRTL ? 'عالي (500 مليون - 1 مليار د.ع)' : 'High (500M-1B IQD)', action: 'select-budget', category: 'high' },
            { id: 'luxury', text: isRTL ? 'فاخر (أكثر من 1 مليار د.ع)' : 'Luxury (Over 1B IQD)', action: 'select-budget', category: 'luxury' },
            { id: 'custom', text: isRTL ? 'مخصص' : 'Custom Range', action: 'select-budget', category: 'custom' }
        ]
    }

    // Get additional specification options
    const getAdditionalSpecs = (): ChatOption[] => {
        return [
            { id: 'bedrooms', text: isRTL ? 'عدد الغرف' : 'Number of Bedrooms', action: 'select-bedrooms', category: 'specs' },
            { id: 'bathrooms', text: isRTL ? 'عدد الحمامات' : 'Number of Bathrooms', action: 'select-bathrooms', category: 'specs' },
            { id: 'area', text: isRTL ? 'المساحة' : 'Area', action: 'select-area', category: 'specs' },
            { id: 'search-now', text: isRTL ? 'البحث الآن' : 'Search Now', action: 'search-now', category: 'search' }
        ]
    }

    // Get bedroom options
    const getBedroomOptions = (): ChatOption[] => {
        return [
            { id: '1', text: '1', action: 'select-bedrooms', category: '1' },
            { id: '2', text: '2', action: 'select-bedrooms', category: '2' },
            { id: '3', text: '3', action: 'select-bedrooms', category: '3' },
            { id: '4', text: '4', action: 'select-bedrooms', category: '4' },
            { id: '5', text: '5', action: 'select-bedrooms', category: '5' },
            { id: '6+', text: '6+', action: 'select-bedrooms', category: '6+' }
        ]
    }

    // Get bathroom options
    const getBathroomOptions = (): ChatOption[] => {
        return [
            { id: '1', text: '1', action: 'select-bathrooms', category: '1' },
            { id: '2', text: '2', action: 'select-bathrooms', category: '2' },
            { id: '3', text: '3', action: 'select-bathrooms', category: '3' },
            { id: '4', text: '4', action: 'select-bathrooms', category: '4' },
            { id: '5+', text: '5+', action: 'select-bathrooms', category: '5+' }
        ]
    }

    // Get area options with more ranges
    const getAreaOptions = (): ChatOption[] => {
        return [
            { id: 'very-small', text: isRTL ? 'صغيرة جداً (أقل من 50م²)' : 'Very Small (Under 50m²)', action: 'select-area', category: 'very-small' },
            { id: 'small', text: isRTL ? 'صغيرة (50-100م²)' : 'Small (50-100m²)', action: 'select-area', category: 'small' },
            { id: 'medium', text: isRTL ? 'متوسطة (100-200م²)' : 'Medium (100-200m²)', action: 'select-area', category: 'medium' },
            { id: 'large', text: isRTL ? 'كبيرة (200-400م²)' : 'Large (200-400m²)', action: 'select-area', category: 'large' },
            { id: 'very-large', text: isRTL ? 'كبيرة جداً (400-800م²)' : 'Very Large (400-800m²)', action: 'select-area', category: 'very-large' },
            { id: 'mansion', text: isRTL ? 'قصر (أكثر من 800م²)' : 'Mansion (Over 800m²)', action: 'select-area', category: 'mansion' }
        ]
    }

    // Check if we have enough filters to search
    const hasMinimumFilters = () => {
        const requiredFields = ['propertyType', 'location', 'budget']
        return requiredFields.every(field => selectedFilters[field])
    }

    // Check if we should search or ask more questions
    const shouldSearchNow = () => {
        return questionCount >= 3 && hasMinimumFilters()
    }

    // Perform search with current filters and navigate to results
    const performSearch = async () => {
        setIsSearching(true)
        
        // Convert filters to search format
        const searchParams = {
            propertyTypeId: selectedFilters.propertyType,
            categoryId: selectedFilters.category,
            styleId: selectedFilters.style,
            cityId: selectedFilters.location,
            bedrooms: selectedFilters.bedrooms,
            bathrooms: selectedFilters.bathrooms,
            area: selectedFilters.area,
            // Budget will be handled separately as minPrice/maxPrice
        }
        
        // Apply filters to search context
        setFilters(searchParams)
        
        // Trigger search update
        onSearchUpdate(searchParams)
        
        // Wait a moment for search to complete, then navigate to results
        setTimeout(() => {
            setIsSearching(false)
            // Navigate to search results page
            router.push('/search?from=chatbot')
        }, 2000)
    }

    // Handle option selection
    const handleOptionSelect = async (option: ChatOption) => {
        const userMessage: ChatMessage = {
            id: Date.now().toString(),
            type: 'user',
            content: option.text,
            timestamp: new Date()
        }

        setMessages((prev: ChatMessage[]) => [...prev, userMessage])
        setIsTyping(true)
        setQuestionCount(prev => prev + 1)

        // Simulate typing delay
        setTimeout(() => {
            handleBotResponse(option)
        }, 1000)
    }

    // Handle bot response based on selected option
    const handleBotResponse = (option: ChatOption) => {
        let botMessage = ''
        let nextOptions: ChatOption[] = []

        switch (option.action) {
            case 'property-type':
                botMessage = isRTL 
                    ? 'ممتاز! اختر نوع العقار الذي تريده:'
                    : 'Great! Choose the type of property you want:'
                nextOptions = getPropertyTypeOptions()
                break

            case 'select-property-type':
                botMessage = isRTL 
                    ? `تم اختيار ${option.text}. الآن اختر الفئة:`
                    : `Selected ${option.text}. Now choose the category:`
                setSelectedFilters((prev: any) => ({ ...prev, propertyType: option.category }))
                nextOptions = getCategoryOptions()
                break

            case 'select-category':
                botMessage = isRTL 
                    ? `تم اختيار ${option.text}. الآن اختر النمط:`
                    : `Selected ${option.text}. Now choose the style:`
                setSelectedFilters((prev: any) => ({ ...prev, category: option.category }))
                nextOptions = getStyleOptions()
                break

            case 'select-style':
                botMessage = isRTL 
                    ? `تم اختيار ${option.text}. الآن اختر الموقع:`
                    : `Selected ${option.text}. Now choose the location:`
                setSelectedFilters((prev: any) => ({ ...prev, style: option.category }))
                nextOptions = getLocationOptions()
                break

            case 'location':
                botMessage = isRTL 
                    ? 'اختر المدينة أو المنطقة:'
                    : 'Choose the city or area:'
                nextOptions = getLocationOptions()
                break

            case 'select-location':
                botMessage = isRTL 
                    ? `تم اختيار ${option.text}. الآن اختر الميزانية:`
                    : `Selected ${option.text}. Now choose the budget:`
                setSelectedFilters((prev: any) => ({ ...prev, location: option.category }))
                nextOptions = getBudgetOptions()
                break

            case 'budget':
                botMessage = isRTL 
                    ? 'اختر نطاق الميزانية:'
                    : 'Choose your budget range:'
                nextOptions = getBudgetOptions()
                break

            case 'select-budget':
                botMessage = isRTL 
                    ? `تم اختيار ${option.text}.`
                    : `Selected ${option.text}.`
                setSelectedFilters((prev: any) => ({ ...prev, budget: option.category }))
                
                // After 3 questions, decide whether to search or ask more
                if (shouldSearchNow()) {
                    botMessage += isRTL 
                        ? ' لدينا معلومات كافية للبحث. هل تريد البحث الآن أم إضافة المزيد من التفاصيل؟'
                        : ' We have enough information to search. Do you want to search now or add more details?'
                    nextOptions = [
                        {
                            id: 'search-now',
                            text: isRTL ? 'البحث الآن' : 'Search Now',
                            action: 'search-now',
                            category: 'search'
                        },
                        {
                            id: 'add-more',
                            text: isRTL ? 'إضافة المزيد من التفاصيل' : 'Add More Details',
                            action: 'add-more',
                            category: 'more'
                        }
                    ]
                } else {
                    botMessage += isRTL 
                        ? ' الآن اختر المزيد من المواصفات:'
                        : ' Now choose more specifications:'
                    nextOptions = getAdditionalSpecs()
                }
                break

            case 'add-more':
                botMessage = isRTL 
                    ? 'ممتاز! اختر المزيد من المواصفات:'
                    : 'Great! Choose more specifications:'
                nextOptions = getAdditionalSpecs()
                break

            case 'select-bedrooms':
                if (option.category === 'specs') {
                    botMessage = isRTL 
                        ? 'اختر عدد الغرف:'
                        : 'Choose number of bedrooms:'
                    nextOptions = getBedroomOptions()
                } else {
                    botMessage = isRTL 
                        ? `تم اختيار ${option.text} غرف.`
                        : `Selected ${option.text} bedrooms.`
                    setSelectedFilters((prev: any) => ({ ...prev, bedrooms: option.category }))
                    
                    if (shouldSearchNow()) {
                        botMessage += isRTL 
                            ? ' هل تريد البحث الآن؟'
                            : ' Do you want to search now?'
                        nextOptions = [
                            {
                                id: 'search-now',
                                text: isRTL ? 'البحث الآن' : 'Search Now',
                                action: 'search-now',
                                category: 'search'
                            }
                        ]
                    } else {
                        nextOptions = getAdditionalSpecs()
                    }
                }
                break

            case 'select-bathrooms':
                if (option.category === 'specs') {
                    botMessage = isRTL 
                        ? 'اختر عدد الحمامات:'
                        : 'Choose number of bathrooms:'
                    nextOptions = getBathroomOptions()
                } else {
                    botMessage = isRTL 
                        ? `تم اختيار ${option.text} حمامات.`
                        : `Selected ${option.text} bathrooms.`
                    setSelectedFilters((prev: any) => ({ ...prev, bathrooms: option.category }))
                    
                    if (shouldSearchNow()) {
                        botMessage += isRTL 
                            ? ' هل تريد البحث الآن؟'
                            : ' Do you want to search now?'
                        nextOptions = [
                            {
                                id: 'search-now',
                                text: isRTL ? 'البحث الآن' : 'Search Now',
                                action: 'search-now',
                                category: 'search'
                            }
                        ]
                    } else {
                        nextOptions = getAdditionalSpecs()
                    }
                }
                break

            case 'select-area':
                if (option.category === 'specs') {
                    botMessage = isRTL 
                        ? 'اختر المساحة:'
                        : 'Choose the area:'
                    nextOptions = getAreaOptions()
                } else {
                    botMessage = isRTL 
                        ? `تم اختيار ${option.text}.`
                        : `Selected ${option.text}.`
                    setSelectedFilters((prev: any) => ({ ...prev, area: option.category }))
                    
                    if (shouldSearchNow()) {
                        botMessage += isRTL 
                            ? ' هل تريد البحث الآن؟'
                            : ' Do you want to search now?'
                        nextOptions = [
                            {
                                id: 'search-now',
                                text: isRTL ? 'البحث الآن' : 'Search Now',
                                action: 'search-now',
                                category: 'search'
                            }
                        ]
                    } else {
                        nextOptions = getAdditionalSpecs()
                    }
                }
                break

            case 'search-now':
                botMessage = isRTL 
                    ? 'ممتاز! جاري البحث عن العقارات...'
                    : 'Excellent! Searching for properties...'
                
                // Perform the search
                performSearch()
                
                // Show results options
                nextOptions = [
                    {
                        id: 'view-results',
                        text: isRTL ? 'عرض النتائج' : 'View Results',
                        action: 'view-results',
                        category: 'results'
                    },
                    {
                        id: 'new-search',
                        text: isRTL ? 'بحث جديد' : 'New Search',
                        action: 'new-search',
                        category: 'new'
                    }
                ]
                break

            case 'quick-search':
                botMessage = isRTL 
                    ? 'اختر نوع البحث السريع:'
                    : 'Choose quick search type:'
                nextOptions = [
                    { id: 'popular', text: isRTL ? 'العقارات الشائعة' : 'Popular Properties', action: 'quick-popular', category: 'popular' },
                    { id: 'recent', text: isRTL ? 'أحدث العقارات' : 'Latest Properties', action: 'quick-recent', category: 'recent' },
                    { id: 'featured', text: isRTL ? 'العقارات المميزة' : 'Featured Properties', action: 'quick-featured', category: 'featured' }
                ]
                break

            case 'view-results':
                botMessage = isRTL 
                    ? 'تم تطبيق الفلاتر. يمكنك الآن رؤية النتائج في صفحة البحث.'
                    : 'Filters applied. You can now see the results in the search page.'
                nextOptions = [
                    {
                        id: 'new-search',
                        text: isRTL ? 'بحث جديد' : 'New Search',
                        action: 'new-search',
                        category: 'new'
                    }
                ]
                break

            case 'new-search':
                botMessage = isRTL 
                    ? 'حسناً، دعنا نبدأ بحثاً جديداً. ماذا تريد البحث عنه؟'
                    : 'Alright, let\'s start a new search. What are you looking for?'
                setSelectedFilters({})
                setQuestionCount(0)
                nextOptions = getChatFlow()
                break

            default:
                botMessage = isRTL 
                    ? 'أعتذر، لم أفهم طلبك. هل يمكنك إعادة صياغته؟'
                    : 'Sorry, I didn\'t understand your request. Can you rephrase it?'
                nextOptions = getChatFlow()
        }

        const botResponse: ChatMessage = {
            id: (Date.now() + 1).toString(),
            content: botMessage,
            type: 'bot',
            timestamp: new Date()
        }

        setMessages((prev: ChatMessage[]) => [...prev, botResponse])
        setCurrentOptions(nextOptions)
        setIsTyping(false)
    }

    // Initialize chat
    useEffect(() => {
        if (isVisible && messages.length === 0) {
            const welcomeMessage: ChatMessage = {
                id: 'welcome',
                type: 'bot',
                content: isRTL 
                    ? 'مرحباً! أنا مساعد البحث في شاناشيل. سأطرح عليك 3 أسئلة أساسية، ثم نقرر إما البحث أو إضافة المزيد من التفاصيل. كيف يمكنني مساعدتك؟'
                    : 'Hello! I\'m Shanashel\'s search assistant. I\'ll ask you 3 basic questions, then we\'ll decide whether to search or add more details. How can I help you?',
                timestamp: new Date()
            }
            setMessages([welcomeMessage])
            setCurrentOptions(getChatFlow())
            setQuestionCount(0)
        }
    }, [isVisible, messages.length, isRTL])

    if (!isVisible) return null

    return (
        <div className="fixed bottom-4 left-4 z-50 w-[420px] max-h-[700px] bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden backdrop-blur-sm">
            {/* Enhanced Chat Header */}
            <div className="bg-gradient-to-br from-green-500 via-emerald-500 to-teal-600 p-6 text-white relative overflow-hidden">
                {/* Background Pattern */}
                <div className="absolute inset-0 opacity-10">
                    <div className="absolute top-0 left-0 w-32 h-32 bg-white rounded-full -translate-x-16 -translate-y-16"></div>
                    <div className="absolute bottom-0 right-0 w-24 h-24 bg-white rounded-full translate-x-12 translate-y-12"></div>
                </div>
                
                <div className="relative flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm border border-white/30">
                            <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                            </svg>
                        </div>
                        <div>
                            <h3 className="font-bold text-xl">
                                {isRTL ? 'مساعد البحث الذكي' : 'AI Search Assistant'}
                            </h3>
                            <p className="text-green-100 text-sm font-medium">
                                {isRTL ? 'شاناشيل العقارية' : 'Shanashel Real Estate'}
                            </p>
                        </div>
                    </div>
                    <button
                        onClick={onToggle}
                        className="w-10 h-10 bg-white/20 hover:bg-white/30 rounded-xl flex items-center justify-center transition-all duration-200 backdrop-blur-sm border border-white/30 hover:scale-110"
                    >
                        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                    </button>
                </div>
            </div>

            {/* Enhanced Chat Messages */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4 max-h-[450px] bg-gradient-to-b from-gray-50 to-white">
                {messages.map((message) => (
                    <div key={message.id} className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] ${message.type === 'user' ? 'order-2' : 'order-1'}`}>
                            {message.type === 'bot' && (
                                <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center text-white text-xs font-bold mb-2 shadow-lg">
                                    AI
                                </div>
                            )}
                            
                            {message.type === 'user' ? (
                                <div className="p-4 bg-gradient-to-br from-green-500 to-emerald-600 text-white rounded-2xl shadow-lg">
                                    <p className="text-sm font-medium">{message.content}</p>
                                </div>
                            ) : (
                                <div className="p-4 bg-white rounded-2xl shadow-md border border-gray-100">
                                    <p className="text-sm text-gray-800 leading-relaxed">{message.content}</p>
                                </div>
                            )}
                        </div>
                    </div>
                ))}
                
                {isTyping && (
                    <div className="flex justify-start">
                        <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-xl flex items-center justify-center text-white text-xs font-bold mb-2 shadow-lg">
                            AI
                        </div>
                        <div className="p-4 bg-white rounded-2xl shadow-md border border-gray-100">
                            <div className="flex space-x-2">
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce"></div>
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                                <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                            </div>
                        </div>
                    </div>
                )}

                {/* Enhanced Search Progress Indicator */}
                {questionCount > 0 && questionCount < 3 && (
                    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-2xl p-4 shadow-sm">
                        <p className="text-blue-800 text-sm font-semibold mb-3 text-center">
                            {isRTL ? 'تقدم البحث' : 'Search Progress'}
                        </p>
                        <div className="flex items-center space-x-3">
                            <div className="flex-1 bg-blue-200 rounded-full h-3 overflow-hidden">
                                <div 
                                    className="bg-gradient-to-r from-blue-500 to-indigo-600 h-3 rounded-full transition-all duration-500 ease-out" 
                                    style={{ width: `${(questionCount / 3) * 100}%` }}
                                ></div>
                            </div>
                            <span className="text-blue-700 text-sm font-bold bg-white px-3 py-1 rounded-full shadow-sm">
                                {questionCount}/3
                            </span>
                        </div>
                    </div>
                )}

                {/* Enhanced Filter Summary */}
                {Object.keys(selectedFilters).length > 0 && (
                    <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-4 shadow-sm">
                        <p className="text-green-800 text-sm font-semibold mb-3 flex items-center gap-2">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                            </svg>
                            {isRTL ? 'الفلاتر المختارة' : 'Selected Filters'}
                        </p>
                        <div className="grid grid-cols-2 gap-2">
                            {Object.entries(selectedFilters).map(([key, value]) => (
                                <div key={key} className="bg-white/60 rounded-lg px-3 py-2 text-center">
                                    <p className="text-green-700 text-xs font-medium">
                                        {isRTL ? `${key}: ${value}` : `${key}: ${value}`}
                                    </p>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Enhanced Chat Actions */}
            {currentOptions.length > 0 && !isTyping && (
                <div className="p-6 border-t border-gray-100 bg-white">
                    <div className="space-y-3">
                        {currentOptions.map((option) => (
                            <button
                                key={option.id}
                                onClick={() => handleOptionSelect(option)}
                                className="w-full text-left p-4 bg-gradient-to-r from-gray-50 to-gray-100 hover:from-green-50 hover:to-emerald-100 border border-gray-200 hover:border-green-300 rounded-2xl transition-all duration-300 text-sm font-medium text-gray-700 hover:text-green-700 hover:shadow-lg transform hover:scale-[1.02] group"
                            >
                                <div className="flex items-center justify-between">
                                    <span>{option.text}</span>
                                    <svg className="w-4 h-4 text-gray-400 group-hover:text-green-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                    </svg>
                                </div>
                            </button>
                        ))}
                    </div>
                </div>
            )}

            {/* Enhanced Search Status */}
            {isSearching && (
                <div className="p-6 border-t border-gray-100 bg-gradient-to-r from-blue-50 to-indigo-50">
                    <div className="flex items-center justify-center space-x-3">
                        <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
                        <span className="text-blue-700 text-sm font-semibold">
                            {isRTL ? 'جاري البحث...' : 'Searching...'}
                        </span>
                    </div>
                    <p className="text-blue-600 text-xs text-center mt-2">
                        {isRTL ? 'سيتم توجيهك إلى صفحة النتائج' : 'You will be redirected to results page'}
                    </p>
                </div>
            )}
        </div>
    )
}
