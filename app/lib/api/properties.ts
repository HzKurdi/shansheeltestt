import { Property, PropertiesResponse } from '../../types/property'

export interface FetchPropertiesParams {
    limit?: number
    offset?: number
    order?: string
    locale?: string
    tagIds?: number[]
}

export async function fetchProperties(params: FetchPropertiesParams = {}): Promise<PropertiesResponse> {
    const { limit = 10, offset = 0, order = 'id', locale, tagIds } = params

    try {
        const searchParams = new URLSearchParams({
            limit: limit.toString(),
            offset: offset.toString(),
            order,
        })

        if (locale) {
            searchParams.append('locale', locale)
        }

        if (tagIds && tagIds.length > 0) {
            tagIds.forEach(tagId => {
                searchParams.append('tagIds', tagId.toString())
            })
        }

        const response = await fetch(`/api/properties?${searchParams}`)

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }

        const properties: Property[] = await response.json()

        return {
            properties,
            total: properties.length,
            hasMore: properties.length === limit
        }
    } catch (error) {
        console.error('Error fetching properties:', error)
        throw error
    }
}

export async function fetchPropertyById(id: number, locale?: string): Promise<Property> {
    try {
        const searchParams = new URLSearchParams({ id: id.toString() })
        if (locale) searchParams.append('locale', locale)

        const response = await fetch(`/api/properties?${searchParams}`)

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`)
        }

        // Handle single property response directly
        const property: Property = await response.json()

        if (!property || !property.id) {
            throw new Error('Property not found')
        }

        return property
    } catch (error) {
        console.error('Error fetching property:', error)
        throw error
    }
}

export function getPropertyImageUrl(checksum: string): string {
    return `https://app.shanashel.com/common/property-images/file/${checksum}`
}