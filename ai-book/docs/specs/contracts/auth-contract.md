# API Contract: Authentication Service

## Base URL
`https://api.your-textbook-domain.com/auth`

## Endpoints

### POST /register
Register a new user.

**Request:**
```json
{
  "email": "user@example.com",
  "name": "John Doe",
  "password": "securePassword123",
  "background": {
    "education": "Bachelor's in Engineering",
    "experience": "2 years in robotics",
    "interests": ["kinematics", "control systems"]
  }
}
```

**Response (201):**
```json
{
  "id": "uuid-string",
  "email": "user@example.com",
  "name": "John Doe",
  "created_at": "2023-10-01T12:00:00Z"
}
```

### POST /login
Authenticate user and return session token.

**Request:**
```json
{
  "email": "user@example.com",
  "password": "securePassword123"
}
```

**Response (200):**
```json
{
  "token": "jwt-token-string",
  "user": {
    "id": "uuid-string",
    "email": "user@example.com",
    "name": "John Doe"
  }
}
```

### GET /profile
Get authenticated user's profile.

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "id": "uuid-string",
  "email": "user@example.com",
  "name": "John Doe",
  "background": {
    "education": "Bachelor's in Engineering",
    "experience": "2 years in robotics",
    "interests": ["kinematics", "control systems"]
  },
  "preferences": {
    "content_level_preference": "intermediate",
    "reading_speed": 200,
    "interface_language": "en"
  }
}
```

### PUT /profile
Update user profile information.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "name": "John Doe-Smith",
  "background": {
    "education": "Master's in Robotics",
    "experience": "3 years in robotics",
    "interests": ["kinematics", "control systems", "machine learning"]
  }
}
```

**Response (200):**
```json
{
  "id": "uuid-string",
  "email": "user@example.com",
  "name": "John Doe-Smith",
  "background": {
    "education": "Master's in Robotics",
    "experience": "3 years in robotics",
    "interests": ["kinematics", "control systems", "machine learning"]
  }
}
```

### POST /preferences
Update user preferences for content personalization.

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "content_level_preference": "advanced",
  "reading_speed": 250,
  "interface_language": "en",
  "accessibility_options": {
    "high_contrast": false,
    "larger_text": true
  }
}
```

**Response (200):**
```json
{
  "message": "Preferences updated successfully"
}
```