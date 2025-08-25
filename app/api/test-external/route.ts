import { NextResponse } from 'next/server'

export async function GET() {
    try {
        console.log('🧪 Testing external API connectivity...')
        
        // Test the main properties endpoint
        const propertiesUrl = 'https://app.shanashel.com/users/agents-properties/?limit=1&offset=0&order=id'
        console.log(`🌐 Testing URL: ${propertiesUrl}`)
        
        const response = await fetch(propertiesUrl, {
            method: 'GET',
            headers: {
                'accept': 'application/json',
            },
            signal: AbortSignal.timeout(10000)
        })
        
        console.log(`📡 Response status: ${response.status}`)
        console.log(`📡 Response ok: ${response.ok}`)
        
        if (!response.ok) {
            const errorText = await response.text()
            console.error(`❌ External API error: ${response.status}`, errorText)
            return NextResponse.json({
                success: false,
                status: response.status,
                error: errorText,
                message: 'External API returned an error'
            })
        }
        
        const data = await response.json()
        console.log(`✅ External API test successful:`, {
            dataType: Array.isArray(data) ? 'array' : typeof data,
            dataLength: Array.isArray(data) ? data.length : 'N/A'
        })
        
        return NextResponse.json({
            success: true,
            status: response.status,
            data: Array.isArray(data) ? data.slice(0, 2) : data, // Return only first 2 items for testing
            message: 'External API is accessible'
        })
        
    } catch (error) {
        console.error('💥 External API test failed:', error)
        
        let errorMessage = 'Unknown error'
        let errorType = 'Unknown'
        
        if (error instanceof Error) {
            errorMessage = error.message
            errorType = error.name
            
            if (error.name === 'TimeoutError') {
                errorMessage = 'Request timed out - external API is slow or unreachable'
            } else if (error.message.includes('fetch')) {
                errorMessage = 'Network error - external API is unreachable'
            }
        }
        
        return NextResponse.json({
            success: false,
            error: errorMessage,
            errorType,
            message: 'External API test failed'
        }, { status: 500 })
    }
}
