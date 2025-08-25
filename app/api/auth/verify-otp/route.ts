import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
    try {
        const { phoneNumber, otp } = await request.json()

        if (!phoneNumber || !otp) {
            return NextResponse.json(
                { error: 'Phone number and OTP are required' },
                { status: 400 }
            )
        }

        // Mock OTP verification - in real app, verify against stored OTP
        // For demo purposes, accept any 6-digit OTP
        if (otp.length === 6 && /^\d{6}$/.test(otp)) {
            return NextResponse.json({
                success: true,
                message: 'OTP verified successfully'
            })
        } else {
            return NextResponse.json(
                { error: 'Invalid OTP' },
                { status: 400 }
            )
        }
    } catch (error) {
        console.error('Verify OTP error:', error)
        return NextResponse.json(
            { error: 'Internal server error' },
            { status: 500 }
        )
    }
}
