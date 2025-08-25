'use client'

import Image from 'next/image'
import { useRouter } from 'next/navigation'
import { Article } from '../../types/article'
import { useLanguage } from '../../contexts/LanguageContext'

interface ArticleCardProps {
    article: Article
}

export default function ArticleCard({ article }: ArticleCardProps) {
    const router = useRouter()
    const { isRTL } = useLanguage()

    const handleReadMore = () => {
        router.push(`/articles/${article.slug}`)
    }

    const formatDate = (dateString: string) => {
        const date = new Date(dateString)
        return date.toLocaleDateString(isRTL ? 'ar-IQ' : 'en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        })
    }

    return (
        <article className={`bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group ${isRTL ? 'text-right' : 'text-left'}`}>
            {/* Article Image */}
            <div className="relative h-48 overflow-hidden">
                <Image
                    src={article.image}
                    alt={article.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                />

                {/* Category Badge */}
                <div className={`absolute top-4 ${isRTL ? 'right-4' : 'left-4'}`}>
                    <span className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-3 py-1 rounded-full text-sm font-medium">
                        {article.category}
                    </span>
                </div>

                {/* Featured Badge */}
                {article.featured && (
                    <div className={`absolute top-4 ${isRTL ? 'left-4' : 'right-4'}`}>
                        <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-xs font-bold">
                            {isRTL ? 'مميز' : 'FEATURED'}
                        </span>
                    </div>
                )}
            </div>

            {/* Article Content */}
            <div className="p-6">
                {/* Article Meta */}
                <div className={`flex items-center justify-between mb-4 text-sm text-gray-500 ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <svg className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                        </svg>
                        <span>{formatDate(article.publishedAt)}</span>
                    </div>

                    <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <svg className={`w-4 h-4 ${isRTL ? 'ml-2' : 'mr-2'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                        </svg>
                        <span>{article.readTime} {isRTL ? 'دقيقة قراءة' : 'min read'}</span>
                    </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-green-600 transition-colors duration-300">
                    {article.title}
                </h3>

                {/* Excerpt */}
                <p className="text-gray-600 mb-4 line-clamp-3 leading-relaxed">
                    {article.excerpt}
                </p>

                {/* Author and Read More */}
                <div className={`flex items-center justify-between ${isRTL ? 'flex-row-reverse' : ''}`}>
                    <div className={`flex items-center ${isRTL ? 'flex-row-reverse' : ''}`}>
                        <div className="w-8 h-8 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center">
                            <span className="text-white text-sm font-bold">
                                {article.author.charAt(0).toUpperCase()}
                            </span>
                        </div>
                        <span className={`text-sm text-gray-600 font-medium ${isRTL ? 'mr-3' : 'ml-3'}`}>
                            {article.author}
                        </span>
                    </div>

                    <button
                        onClick={handleReadMore}
                        className="bg-gradient-to-r from-green-500 to-teal-600 text-white px-6 py-2 rounded-lg font-medium hover:shadow-lg transform hover:scale-105 transition-all duration-200"
                    >
                        {isRTL ? 'اقرأ المزيد' : 'Read More'}
                    </button>
                </div>

                {/* Tags */}
                {article.tags && article.tags.length > 0 && (
                    <div className={`mt-4 pt-4 border-t border-gray-100 ${isRTL ? 'text-right' : 'text-left'}`}>
                        <div className={`flex flex-wrap gap-2 ${isRTL ? 'justify-end' : 'justify-start'}`}>
                            {article.tags.slice(0, 3).map((tag, index) => (
                                <span
                                    key={index}
                                    className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs font-medium"
                                >
                                    #{tag}
                                </span>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </article>
    )
}