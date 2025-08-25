import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
    console.log('🚀 API Route: Received search request');

    try {
        // Parse the request body
        const body = await request.json();
        const { domain, limit, offset, order } = body;

        console.log('📋 API Route: Request body:', body);
        console.log('🏗️ API Route: Domain:', domain);
        console.log('📊 API Route: Limit:', limit);
        console.log('📍 API Route: Offset:', offset);
        console.log('🔄 API Route: Order:', order);

        // Build the external API URL with query parameters
        const externalApiUrl = new URL('https://app.shanashel.com/users/agents-properties/search');
        externalApiUrl.searchParams.set('domain', domain);
        externalApiUrl.searchParams.set('limit', limit.toString());
        externalApiUrl.searchParams.set('offset', offset.toString());
        externalApiUrl.searchParams.set('order', order);

        console.log('🔗 API Route: External API URL:', externalApiUrl.toString());

        // Make the request to the external API
        const response = await fetch(externalApiUrl.toString(), {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Accept': 'application/json',
                'Accept-Language': 'en-US,en;q=0.9'
            }
        });

        console.log('📡 API Route: External API response status:', response.status);
        console.log('📡 API Route: External API response ok:', response.ok);

        if (!response.ok) {
            const errorText = await response.text();
            console.error('❌ API Route: External API error:', response.status, errorText);
            return NextResponse.json(
                { error: 'External API error', details: errorText },
                { status: response.status }
            );
        }

        const data = await response.json();
        console.log('✅ API Route: External API response data type:', Array.isArray(data) ? 'Array' : typeof data);
        console.log('✅ API Route: External API response length:', Array.isArray(data) ? data.length : 'N/A');

        return NextResponse.json(data);

    } catch (error) {
        console.error('💥 API Route: Error occurred:', error);
        return NextResponse.json(
            { error: 'Internal server error', details: error instanceof Error ? error.message : 'Unknown error' },
            { status: 500 }
        );
    }
}