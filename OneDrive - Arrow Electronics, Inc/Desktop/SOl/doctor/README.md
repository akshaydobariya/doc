# Dental Appointment Booking System - Setup Guide

## Environment Setup

### 1. Google Cloud Console Setup
1. Go to [Google Cloud Console](https://console.cloud.google.com)
2. Create a new project
3. Enable the following APIs:
   - Google Calendar API
   - Google OAuth2 API
4. Create OAuth 2.0 credentials:
   - Go to "Credentials"
   - Click "Create Credentials" → "OAuth 2.0 Client ID"
   - Select "Web Application"
   - Add authorized redirect URIs:
     - `http://localhost:3000/auth/callback` (development)
     - Your production callback URL
5. Note down the Client ID and Client Secret

### 2. MongoDB Atlas Setup
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a new cluster
3. Create a database user
4. Get your connection string
5. Whitelist your IP address

### 3. Backend Environment (.env)
```env
# MongoDB
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<dbname>

# Server
PORT=5000
BACKEND_URL=http://localhost:5000 # In production, use your domain
FRONTEND_URL=http://localhost:3000

# Google OAuth
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret

# Session
SESSION_SECRET=random_secure_string

# Webhook
WEBHOOK_SECRET=random_secure_string
```

### 4. SSL Setup for Production
For webhooks to work in production:
1. Get SSL certificate for your domain
2. Set up proper domain verification for Google Calendar API
3. Update BACKEND_URL to use https://

## API Documentation

### Authentication Flow

#### 1. Get Google OAuth URL
```bash
# For Doctor
curl -X GET "http://localhost:5000/api/auth/google/url?role=doctor"

# For Client
curl -X GET "http://localhost:5000/api/auth/google/url?role=client"
```
Response:
```json
{
  "url": "https://accounts.google.com/o/oauth2/v2/auth?..."
}
```

#### 2. Handle OAuth Callback
```bash
curl -X POST "http://localhost:5000/api/auth/google/callback" \
  -H "Content-Type: application/json" \
  -d '{
    "code": "authentication_code_from_google",
    "state": "doctor_or_client"
  }'
```

#### 3. Get Current User
```bash
curl -X GET "http://localhost:5000/api/auth/current-user" \
  -H "Cookie: connect.sid=your_session_cookie"
```

### Calendar Management (Doctor)

#### 1. Setup Calendar Integration
```bash
curl -X POST "http://localhost:5000/api/calendar/sync" \
  -H "Cookie: connect.sid=your_session_cookie"
```

#### 2. Create Available Slot
```bash
curl -X POST "http://localhost:5000/api/calendar/slots" \
  -H "Content-Type: application/json" \
  -H "Cookie: connect.sid=your_session_cookie" \
  -d '{
    "startTime": "2025-10-01T09:00:00Z",
    "endTime": "2025-10-01T10:00:00Z",
    "type": "General Consultation"
  }'
```

#### 3. Setup Calendar Webhook
```bash
curl -X POST "http://localhost:5000/api/webhook/setup" \
  -H "Content-Type: application/json" \
  -H "Cookie: connect.sid=your_session_cookie" \
  -d '{
    "userId": "doctor_user_id"
  }'
```

### Appointment Booking (Client)

#### 1. Get Available Slots
```bash
curl -X GET "http://localhost:5000/api/calendar/slots?doctorId=doctor_id&startDate=2025-10-01&endDate=2025-10-31" \
  -H "Cookie: connect.sid=your_session_cookie"
```

#### 2. Book Appointment
```bash
curl -X POST "http://localhost:5000/api/calendar/slots/book" \
  -H "Content-Type: application/json" \
  -H "Cookie: connect.sid=your_session_cookie" \
  -d '{
    "slotId": "slot_id"
  }'
```

## System Workflow

### Doctor Flow

1. **Authentication**
   - Doctor visits the login page
   - Clicks "Login as Doctor"
   - Authorizes with Google OAuth
   - Redirected to doctor dashboard

2. **Calendar Setup**
   - System automatically syncs with Google Calendar
   - Sets up webhook for real-time updates
   - Imports existing calendar events

3. **Slot Management**
   - Create available slots
   - View booked appointments
   - Receive real-time updates via webhook

### Client Flow

1. **Authentication**
   - Client visits the login page
   - Clicks "Login as Patient"
   - Authorizes with Google OAuth
   - Redirected to client dashboard

2. **Appointment Booking**
   - View list of available doctors
   - Select doctor to view available slots
   - Book preferred time slot
   - Receive confirmation

### Webhook Flow

1. **Initial Setup**
   - When doctor connects calendar
   - System registers webhook with Google
   - Stores webhook details in database

2. **Real-time Updates**
   - Google sends notification on calendar changes
   - System validates webhook request
   - Updates database with changes
   - Reflects changes in UI immediately

3. **Webhook Maintenance**
   - System monitors webhook expiration
   - Automatically renews before expiry
   - Handles failed notifications with retries

## Running the Application

### Development Environment

1. Start Backend:
```bash
cd backend
npm install
npm run dev
```

2. Start Frontend:
```bash
cd frontend
npm install
npm start
```

### Production Environment

1. Backend Build:
```bash
cd backend
npm install
npm start
```

2. Frontend Build:
```bash
cd frontend
npm install
npm run build
```

## Error Handling

The application implements comprehensive error handling:

1. **API Errors**
   - 400: Bad Request
   - 401: Unauthorized
   - 403: Forbidden
   - 404: Not Found
   - 500: Internal Server Error

2. **Webhook Errors**
   - Invalid signature
   - Expired webhook
   - Failed notifications

3. **Calendar Sync Errors**
   - Token expiration
   - API quota limits
   - Network issues

## Monitoring and Maintenance

1. **Webhook Health**
   - Monitor webhook status
   - Check notification delivery
   - Track sync status

2. **Calendar Sync**
   - Monitor sync tokens
   - Track last sync time
   - Handle sync conflicts

3. **Performance Monitoring**
   - API response times
   - Database queries
   - Webhook processing time