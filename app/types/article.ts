export interface Article {
    id: number
    slug: string
    title: string
    excerpt: string
    content: string
    image: string
    author: string
    publishedAt: string
    readTime: number
    category: string
    tags: string[]
    featured: boolean
}

export interface ArticleCardProps {
    article: Article
}

export interface ArticlesSectionProps {
    title?: string
    showFeatured?: boolean
    limit?: number
}