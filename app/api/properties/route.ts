import { NextRequest, NextResponse } from 'next/server'

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url)
    const limit = searchParams.get('limit') || '10'
    const offset = searchParams.get('offset') || '0'
    const order = searchParams.get('order') || 'id'
    const locale = searchParams.get('locale')
    const id = searchParams.get('id')
    const type = searchParams.get('type') // For common fields
    const tagIds = searchParams.getAll('tagIds') // Get tag IDs for filtering

    console.log('🚀 API Route: Received request with params:', {
        limit,
        offset,
        order,
        locale,
        id,
        type,
        tagIds
    })

    try {
        const headers: Record<string, string> = {
            'accept': 'application/json',
        }

        if (locale) {
            headers['Accept-Language'] = locale === 'ar' ? 'ar_001' : 'en_US'
        }

        let url: string

        // Handle common fields requests
        if (type) {
            // Map frontend type names to API endpoint names based on the documentation
            const typeMap: Record<string, string> = {
                'countries': 'countries',
                'provinces': 'provinces',
                'cities': 'cities',
                'propertyTypes': 'property-type',
                'offerTypes': 'offer-types',
                'currency': 'currency', // Fixed: frontend now sends 'currency'
                'property-style': 'property-style', // Fixed: frontend now sends 'property-style'
                'property-category': 'property-category', // Fixed: frontend now sends 'property-category'
                'area-measurement-unit': 'area-measurement-unit', // Fixed: frontend now sends 'area-measurement-unit'
                'supply': 'supply', // Fixed: frontend now sends 'supply'
                'parking': 'parking',
                'rent-duration': 'rent-duration', // Fixed: frontend now sends 'rent-duration'
                'property-residential-type': 'property-residential-type', // Fixed: frontend now sends 'property-residential-type'
                'property-agriculture-type': 'property-agriculture-type'
            }

            const endpoint = typeMap[type]
            if (!endpoint) {
                console.error(`❌ Invalid type requested: ${type}`)
                return NextResponse.json({ error: 'Invalid type' }, { status: 400 })
            }

            // Use smaller limit to avoid 422 errors
            const commonLimit = parseInt(limit) > 50 ? '50' : limit
            url = `https://app.shanashel.com/common/${endpoint}/?limit=${commonLimit}&offset=${offset}&order=${order}`
        }
        // Handle properties requests
        else {
            if (id) {
                // For single property by ID - using the correct endpoint format
                url = `https://app.shanashel.com/users/agents-properties/${id}`
                console.log(`🔍 Fetching single property with ID ${id}: ${url}`)
            } else {
                // For property list
                let baseUrl = `https://app.shanashel.com/users/agents-properties/?limit=${limit}&offset=${offset}&order=${order}`
                
                // Add tag filtering if tagIds are provided
                if (tagIds && tagIds.length > 0) {
                    tagIds.forEach(tagId => {
                        baseUrl += `&tag_ids=${tagId}`
                    })
                }
                
                url = baseUrl
                console.log(`🏠 Fetching properties list: ${url}`)
            }
        }

        console.log(`🌐 Making request to: ${url}`)
        console.log(`📋 Request headers:`, headers)

        const response = await fetch(url, {
            headers,
            // Add timeout and better error handling
            signal: AbortSignal.timeout(15000) // 15 second timeout
        })

        console.log(`📡 Response status: ${response.status}`)
        console.log(`📡 Response ok: ${response.ok}`)

        if (!response.ok) {
            const errorText = await response.text()
            console.error(`❌ HTTP error for ${type || (id ? `property ${id}` : 'properties')}: ${response.status}`)
            console.error(`❌ Error response:`, errorText)

            // Return empty array for common fields that don't exist or have errors
            if (type && (response.status === 404 || response.status === 422)) {
                console.log(`⚠️ Returning empty array for ${type} due to ${response.status}`)
                return NextResponse.json([])
            }

            throw new Error(`HTTP error! status: ${response.status}, response: ${errorText}`)
        }

        const data = await response.json()
        console.log(`✅ Successfully fetched ${type || (id ? `property ${id}` : 'properties')}: ${Array.isArray(data) ? data.length : 'single'} items`)
        
        if (Array.isArray(data) && data.length > 0) {
            console.log(`📊 Sample data:`, data[0])
        }

        return NextResponse.json(data)
    } catch (error) {
        console.error(`💥 API Error for ${type || (id ? `property ${id}` : 'properties')}:`, error)

        // Return empty array for common fields on error
        if (type) {
            console.log(`⚠️ Returning empty array for ${type} due to error`)
            return NextResponse.json([])
        }

        // Better error handling for properties
        if (error instanceof Error) {
            if (error.name === 'TimeoutError') {
                console.error('⏰ Request timed out after 15 seconds')
                return NextResponse.json({ error: 'Request timeout' }, { status: 408 })
            }
            
            if (error.message.includes('fetch')) {
                console.error('🌐 Network error - check if external API is accessible')
                return NextResponse.json({ error: 'Network error - external API unavailable' }, { status: 503 })
            }
        }

        return NextResponse.json({ error: 'Internal server error' }, { status: 500 })
    }
}