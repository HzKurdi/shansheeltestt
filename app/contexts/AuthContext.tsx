'use client'

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react'

export interface User {
    id: string
    firstName: string
    lastName: string
    email: string
    username: string
    partnerId: string
    userContext: {
        lang: string
        tz: string
        uid: string
    }
}

export interface LoginData {
    phoneNumber: string
    password: string
}

export interface RegisterData {
    firstName: string
    lastName: string
    phoneNumber: string
    password: string
    confirmPassword: string
    birthDate: string
    gender: string
}

interface AuthContextType {
    user: User | null
    isAuthenticated: boolean
    isLoading: boolean
    login: (data: LoginData) => Promise<boolean>
    register: (data: RegisterData) => Promise<boolean>
    logout: () => void
    sendOTP: (phoneNumber: string) => Promise<boolean>
    verifyOTP: (phoneNumber: string, otp: string) => Promise<boolean>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function useAuth() {
    const context = useContext(AuthContext)
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider')
    }
    return context
}

interface AuthProviderProps {
    children: ReactNode
}

export function AuthProvider({ children }: AuthProviderProps) {
    const [user, setUser] = useState<User | null>(null)
    const [isLoading, setIsLoading] = useState(true)

    // Check if user is already logged in on mount
    useEffect(() => {
        const checkAuth = async () => {
            try {
                const token = localStorage.getItem('authToken')
                const userData = localStorage.getItem('userData')
                
                if (token && userData) {
                    setUser(JSON.parse(userData))
                }
            } catch (error) {
                console.error('Error checking auth:', error)
                localStorage.removeItem('authToken')
                localStorage.removeItem('userData')
            } finally {
                setIsLoading(false)
            }
        }

        checkAuth()
    }, [])

    const login = async (data: LoginData): Promise<boolean> => {
        try {
            setIsLoading(true)
            
            const response = await fetch('/api/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || 'Login failed')
            }

            const result = await response.json()
            
            // Store token and user data
            localStorage.setItem('authToken', result.token)
            localStorage.setItem('userData', JSON.stringify(result.user))
            
            setUser(result.user)
            return true
        } catch (error) {
            console.error('Login error:', error)
            return false
        } finally {
            setIsLoading(false)
        }
    }

    const register = async (data: RegisterData): Promise<boolean> => {
        try {
            setIsLoading(true)
            
            const response = await fetch('/api/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(data),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || 'Registration failed')
            }

            const result = await response.json()
            
            // Store token and user data
            localStorage.setItem('authToken', result.token)
            localStorage.setItem('userData', JSON.stringify(result.user))
            
            setUser(result.user)
            return true
        } catch (error) {
            console.error('Registration error:', error)
            return false
        } finally {
            setIsLoading(false)
        }
    }

    const sendOTP = async (phoneNumber: string): Promise<boolean> => {
        try {
            const response = await fetch('/api/auth/send-otp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ phoneNumber }),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || 'Failed to send OTP')
            }

            return true
        } catch (error) {
            console.error('Send OTP error:', error)
            return false
        }
    }

    const verifyOTP = async (phoneNumber: string, otp: string): Promise<boolean> => {
        try {
            const response = await fetch('/api/auth/verify-otp', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ phoneNumber, otp }),
            })

            if (!response.ok) {
                const errorData = await response.json()
                throw new Error(errorData.error || 'OTP verification failed')
            }

            return true
        } catch (error) {
            console.error('Verify OTP error:', error)
            return false
        }
    }

    const logout = () => {
        localStorage.removeItem('authToken')
        localStorage.removeItem('userData')
        setUser(null)
    }

    const value: AuthContextType = {
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        register,
        logout,
        sendOTP,
        verifyOTP,
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}
