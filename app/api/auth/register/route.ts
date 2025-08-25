import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    try {
        const { firstName, lastName, phoneNumber, password, confirmPassword, birthDate, gender } = await request.json()

        // Mock validation
        if (!firstName || !lastName || !phoneNumber || !password || !confirmPassword) {
            return NextResponse.json(
                { error: 'All fields are required' },
                { status: 400 }
            )
        }

        if (password !== confirmPassword) {
            return NextResponse.json(
                { error: 'Passwords do not match' },
                { status: 400 }
            )
        }

        // Mock user creation - in real app, save to database
        const user = {
            id: '2',
            firstName,
            lastName,
            email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@example.com`,
            username: `${firstName.toLowerCase()}${lastName.toLowerCase()}`,
            partnerId: 'PARTNER002',
            userContext: {
                lang: 'en',
                tz: 'Asia/Baghdad',
                uid: 'UID002'
            }
        }

        const token = 'mock-jwt-token-' + Date.now()

        return NextResponse.json({
            success: true,
            token,
            user
        })
    } catch (error) {
        console.error('Registration error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
