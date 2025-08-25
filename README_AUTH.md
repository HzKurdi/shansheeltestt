# Authentication System Documentation

## Overview
This document describes the authentication system implemented for the Shanashel Real Estate website. The system includes user registration, login, OTP verification, and profile management.

## Features

### 1. User Authentication
- **Login**: Phone number + password authentication
- **Register**: Full user registration with OTP verification
- **OTP Verification**: SMS-based phone number verification
- **Profile Management**: User profile display and logout

### 2. Security Features
- Token-based authentication
- Local storage for session persistence
- Form validation and error handling
- Secure password requirements

### 3. Localization Support
- Full Arabic and English support
- RTL layout support for Arabic
- Localized error messages and UI text

## Components

### AuthContext (`app/contexts/AuthContext.tsx`)
Manages global authentication state including:
- User information
- Authentication tokens
- Login/logout functions
- OTP verification
- Token restoration

### AuthModal (`app/components/auth/AuthModal.tsx`)
Main authentication interface with:
- Login/Register form switching
- OTP verification step
- Form validation
- Error handling
- Success messages

### UserProfile (`app/components/auth/UserProfile.tsx`)
Displays authenticated user information:
- User avatar and name
- Profile dropdown menu
- Logout functionality

## API Endpoints

### 1. Login (`/api/auth/login`)
```http
POST /api/auth/login
Content-Type: application/json

{
  "phoneNumber": "1234567890",
  "password": "123456"
}
```

**Response:**
```json
{
  "success": true,
  "token": "mock_jwt_token_1234567890",
  "user": {
    "id": "1",
    "firstName": "Demo",
    "lastName": "User",
    "phoneNumber": "1234567890",
    "countryCode": "+964"
  }
}
```

### 2. Register (`/api/auth/register`)
```http
POST /api/auth/register
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "phoneNumber": "1234567890",
  "countryCode": "+964",
  "password": "123456",
  "confirmPassword": "123456",
  "birthDate": "1990-01-01",
  "gender": "male"
}
```

### 3. Send OTP (`/api/auth/send-otp`)
```http
POST /api/auth/send-otp
Content-Type: application/json

{
  "phoneNumber": "1234567890"
}
```

### 4. Verify OTP (`/api/auth/verify-otp`)
```http
POST /api/auth/verify-otp
Content-Type: application/json

{
  "phoneNumber": "1234567890",
  "otp": "123456"
}
```

## Usage

### 1. Adding Authentication to Components
```tsx
import { useAuth } from '../contexts/AuthContext'

function MyComponent() {
  const { user, isAuthenticated, login, logout } = useAuth()
  
  if (isAuthenticated) {
    return <div>Welcome, {user.firstName}!</div>
  }
  
  return <div>Please log in</div>
}
```

### 2. Opening Authentication Modal
```tsx
import AuthModal from '../components/auth/AuthModal'

function MyComponent() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  
  return (
    <>
      <button onClick={() => setIsAuthModalOpen(true)}>
        Login
      </button>
      
      <AuthModal
        isOpen={isAuthModalOpen}
        onClose={() => setIsAuthModalOpen(false)}
        initialMode="login"
      />
    </>
  )
}
```

### 3. Protected Routes
```tsx
import { useAuth } from '../contexts/AuthContext'
import { useRouter } from 'next/navigation'

function ProtectedPage() {
  const { isAuthenticated, isLoading } = useAuth()
  const router = useRouter()
  
  useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.push('/login')
    }
  }, [isAuthenticated, isLoading, router])
  
  if (isLoading) return <div>Loading...</div>
  if (!isAuthenticated) return null
  
  return <div>Protected content</div>
}
```

## Demo Credentials

For testing purposes, use these demo credentials:

**Login:**
- Phone Number: Any valid phone number (10+ digits)
- Password: `123456`

**OTP Verification:**
- Any 6-digit number (e.g., `123456`)

## Implementation Notes

### Current Status
- ✅ Frontend authentication components
- ✅ Authentication context and state management
- ✅ API endpoints (mock implementation)
- ✅ Form validation and error handling
- ✅ Localization support
- ✅ Responsive design

### TODO for Production
- [ ] Integrate with real backend authentication service
- [ ] Implement proper JWT token handling
- [ ] Add password hashing and security
- [ ] Integrate with SMS service for OTP
- [ ] Add rate limiting for OTP requests
- [ ] Implement password reset functionality
- [ ] Add email verification
- [ ] Implement session management
- [ ] Add CSRF protection
- [ ] Add audit logging

### Security Considerations
1. **Never store passwords in plain text**
2. **Use HTTPS in production**
3. **Implement proper session management**
4. **Add rate limiting for authentication attempts**
5. **Validate and sanitize all user inputs**
6. **Use secure token storage methods**
7. **Implement proper error handling without information leakage**

## File Structure
```
app/
├── contexts/
│   └── AuthContext.tsx          # Authentication context
├── components/
│   └── auth/
│       ├── AuthModal.tsx        # Authentication modal
│       └── UserProfile.tsx      # User profile component
├── api/
│   └── auth/
│       ├── login/
│       │   └── route.ts         # Login API
│       ├── register/
│       │   └── route.ts         # Register API
│       ├── send-otp/
│       │   └── route.ts         # Send OTP API
│       └── verify-otp/
│           └── route.ts         # Verify OTP API
└── layout.tsx                   # Root layout with AuthProvider
```

## Troubleshooting

### Common Issues

1. **Authentication not working**
   - Check if AuthProvider is wrapping your app
   - Verify API endpoints are accessible
   - Check browser console for errors

2. **OTP not sending**
   - Verify phone number format
   - Check API endpoint response
   - Look for console logs (demo mode shows OTP in console)

3. **Form validation errors**
   - Check required field values
   - Verify password confirmation matches
   - Ensure phone number is valid

4. **Localization not working**
   - Verify LanguageContext is properly set up
   - Check translation keys exist
   - Ensure RTL layout is working

## Support

For issues or questions about the authentication system, check:
1. Browser console for JavaScript errors
2. Network tab for API request/response issues
3. Component props and state management
4. Context provider setup in layout files
