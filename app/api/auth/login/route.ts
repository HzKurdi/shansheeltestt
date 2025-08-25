import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    try {
        const { phoneNumber, password } = await request.json()

        // Mock validation
        if (!phoneNumber || !password) {
            return NextResponse.json(
                { error: 'Phone number and password are required' },
                { status: 400 }
            )
        }

        // Mock authentication - in real app, validate against database
        if (phoneNumber === '1234567890' && password === 'password123') {
            const user = {
                id: '1',
                firstName: 'John',
                lastName: 'Doe',
                email: 'john.doe@example.com',
                username: 'johndoe',
                partnerId: 'PARTNER001',
                userContext: {
                    lang: 'en',
                    tz: 'Asia/Baghdad',
                    uid: 'UID001'
                }
            }

            const token = 'mock-jwt-token-' + Date.now()

            return NextResponse.json({
                success: true,
                token,
                user
            })
        } else {
            return NextResponse.json(
                { error: 'Invalid credentials' },
                { status: 401 }
            )
        }
    } catch (error) {
        console.error('Login error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
