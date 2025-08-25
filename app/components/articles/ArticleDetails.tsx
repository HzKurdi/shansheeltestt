'use client'

import Image from 'next/image'
import { Article } from '../../types/article'
import { useLanguage } from '../../contexts/LanguageContext'

interface ArticleDetailsProps {
    article: Article
}

export default function ArticleDetails({ article }: ArticleDetailsProps) {
    const { isRTL } = useLanguage()

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString(isRTL ? 'ar-IQ' : 'en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    const shareArticle = () => {
        if (navigator.share) {
            navigator.share({
                title: article.title,
                text: article.excerpt,
                url: window.location.href,
            })
        } else {
            navigator.clipboard.writeText(window.location.href)
            // You could add a toast notification here
        }
    }

    return (
        <div className="min-h-screen bg-gray-50 py-8">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Back Button */}
                <button
                    onClick={() => window.history.back()}
                    className={`flex ${isRTL ? 'flex-row-reverse' : 'flex-row'} items-center text-gray-600 hover:text-green-600 mb-8 transition-colors duration-200`}
                >
                    <svg className={`w-5 h-5 ${isRTL ? 'ml-2 rotate-180' : 'mr-2'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                    {isRTL ? 'العودة للمقالات' : 'Back to Articles'}
                </button>

                {/* Article Header */}
                <article className="bg-white rounded-2xl shadow-lg overflow-hidden">
                    {/* Hero Image */}
                    <div className="relative h-64 md:h-96">
                        <Image
                            src={article.image}
                            alt={article.title}
                            fill
                            className="object-cover"
                            priority
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 1200px"
                        />

                        {/* Category and Featured Badges */}
                        <div className="absolute top-6 left-6 flex gap-3">
                            <span className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-4 py-2 rounded-full text-sm font-medium">
                                {article.category}
                            </span>
                            {article.featured && (
                                <span className="bg-yellow-500 text-white px-4 py-2 rounded-full text-sm font-bold">
                                    {isRTL ? 'مميز' : 'FEATURED'}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Article Content */}
                    <div className="p-8">
                        {/* Article Meta */}
                        <div className={`flex items-center justify-between mb-6 pb-6 border-b border-gray-200 ${isRTL ? 'flex-row-reverse' : ''}`}>
                            <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                                    <span className="text-white text-lg font-bold">
                                        {article.author.charAt(0).toUpperCase()}
                                    </span>
                                </div>
                                <div className={isRTL ? 'mr-4' : 'ml-4'}>
                                    <div className="font-semibold text-gray-900">{article.author}</div>
                                    <div className="text-sm text-gray-500">{formatDate(article.publishedAt)}</div>
                                </div>
                            </div>

                            <div className={`flex items-center gap-6 text-sm text-gray-500 ${isRTL ? 'flex-row-reverse' : ''}`}>
                                <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                                    <svg className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                                    </svg>
                                    <span>{article.readTime} {isRTL ? 'دقيقة قراءة' : 'min read'}</span>
                                </div>

                                <button
                                    onClick={shareArticle}
                                    className={`flex items-center hover:text-green-600 transition-colors ${isRTL ? 'flex-row-reverse' : ''}`}
                                >
                                    <svg className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.367 2.684 3 3 0 00-5.367-2.684z" />
                                    </svg>
                                    {isRTL ? 'مشاركة' : 'Share'}
                                </button>
                            </div>
                        </div>

                        {/* Title */}
                        <h1 className={`text-4xl font-bold text-gray-900 mb-6 leading-tight ${isRTL ? 'text-right' : 'text-left'}`}>
                            {article.title}
                        </h1>

                        {/* Excerpt */}
                        <p className={`text-xl text-gray-600 mb-8 leading-relaxed ${isRTL ? 'text-right' : 'text-left'}`}>
                            {article.excerpt}
                        </p>

                        {/* Article Content */}
                        <div className={`prose prose-lg max-w-none ${isRTL ? 'text-right' : 'text-left'}`}>
                            {article.content.split('\n\n').map((paragraph, index) => (
                                <p key={index} className="mb-6 text-gray-700 leading-relaxed">
                                    {paragraph}
                                </p>
                            ))}
                        </div>

                        {/* Tags */}
                        {article.tags && article.tags.length > 0 && (
                            <div className={`mt-8 pt-8 border-t border-gray-200 ${isRTL ? 'text-right' : 'text-left'}`}>
                                <h3 className="text-lg font-semibold text-gray-900 mb-4">
                                    {isRTL ? 'الكلمات المفتاحية' : 'Tags'}
                                </h3>
                                <div className={`flex flex-wrap gap-3 ${isRTL ? 'justify-end' : 'justify-start'}`}>
                                    {article.tags.map((tag, index) => (
                                        <span
                                            key={index}
                                            className="bg-gradient-to-r from-green-100 to-teal-100 text-green-800 px-4 py-2 rounded-full text-sm font-medium hover:from-green-200 hover:to-teal-200 transition-colors cursor-pointer"
                                        >
                                            #{tag}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Call to Action */}
                        <div className="mt-12 p-6 bg-gradient-to-r from-green-50 to-teal-50 rounded-xl">
                            <div className={`text-center ${isRTL ? 'text-right' : 'text-left'}`}>
                                <h3 className="text-xl font-bold text-gray-900 mb-4">
                                    {isRTL ? 'هل تبحث عن عقار؟' : 'Looking for Property?'}
                                </h3>
                                <p className="text-gray-600 mb-6">
                                    {isRTL
                                        ? 'تصفح مجموعتنا الواسعة من العقارات المميزة في العراق'
                                        : 'Browse our extensive collection of premium properties in Iraq'
                                    }
                                </p>
                                <button
                                    onClick={() => window.location.href = '/'}
                                    className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                                >
                                    {isRTL ? 'تصفح العقارات' : 'Browse Properties'}
                                </button>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </div>
    )
}