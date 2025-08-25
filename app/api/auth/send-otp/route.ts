import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    try {
        const { phoneNumber } = await request.json()

        if (!phoneNumber) {
            return NextResponse.json(
                { error: 'Phone number is required' },
                { status: 400 }
            )
        }

        // Mock OTP generation - in real app, generate and send via SMS
        const otp = Math.floor(100000 + Math.random() * 900000).toString()

        // Store OTP in memory (in real app, use Redis or database)
        // For demo, we'll just return success
        console.log(`OTP for ${phoneNumber}: ${otp}`)

        return NextResponse.json({
            success: true,
            message: 'OTP sent successfully',
            // In real app, don't return OTP in response
            // otp: otp // Remove this in production
        })
    } catch (error) {
        console.error('Send OTP error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
