# API Contract: User Authentication and Profile Management

## Overview
This document defines the API endpoints for user authentication and profile management in the AI-Native textbook application.

## Base URL
`https://api.textbook.example.com/v1` (placeholder - will be replaced with actual deployment URL)

## Authentication
Most endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Endpoints

### User Registration
- **Endpoint**: `POST /auth/register`
- **Description**: Register a new user account
- **Authentication Required**: No
- **Request Body**:
  ```json
  {
    "email": "string (required, valid email format)",
    "password": "string (required, min 8 chars)",
    "name": "string (required, max 100 chars)",
    "background": "string (required, one of: 'beginner', 'intermediate', 'advanced', 'researcher', 'practitioner')"
  }
  ```
- **Success Response (201 Created)**:
  ```json
  {
    "user": {
      "id": "string (UUID)",
      "email": "string",
      "name": "string",
      "background": "string",
      "createdAt": "datetime (ISO 8601)"
    },
    "token": "string (JWT token)"
  }
  ```
- **Error Response (400 Bad Request)**:
  ```json
  {
    "error": "string (e.g., 'Invalid email format', 'Password too short', 'Background not in allowed values')"
  }
  ```
- **Error Response (409 Conflict)**:
  ```json
  {
    "error": "User with this email already exists"
  }
  ```

### User Login
- **Endpoint**: `POST /auth/login`
- **Description**: Authenticate user and return JWT token
- **Authentication Required**: No
- **Request Body**:
  ```json
  {
    "email": "string (required)",
    "password": "string (required)"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "user": {
      "id": "string (UUID)",
      "email": "string",
      "name": "string",
      "background": "string"
    },
    "token": "string (JWT token)"
  }
  ```
- **Error Response (401 Unauthorized)**:
  ```json
  {
    "error": "Invalid credentials"
  }
  ```

### Get User Profile
- **Endpoint**: `GET /auth/profile`
- **Description**: Retrieve current user's profile information
- **Authentication Required**: Yes
- **Success Response (200 OK)**:
  ```json
  {
    "id": "string (UUID)",
    "email": "string",
    "name": "string",
    "background": "string",
    "createdAt": "datetime (ISO 8601)",
    "updatedAt": "datetime (ISO 8601)"
  }
  ```
- **Error Response (401 Unauthorized)**:
  ```json
  {
    "error": "Authentication required"
  }
  ```

### Update User Profile
- **Endpoint**: `PUT /auth/profile`
- **Description**: Update user's profile information
- **Authentication Required**: Yes
- **Request Body**:
  ```json
  {
    "name": "string (optional, max 100 chars)",
    "background": "string (optional, one of: 'beginner', 'intermediate', 'advanced', 'researcher', 'practitioner')"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "id": "string (UUID)",
    "email": "string",
    "name": "string",
    "background": "string",
    "createdAt": "datetime (ISO 8601)",
    "updatedAt": "datetime (ISO 8601)"
  }
  ```
- **Error Response (400 Bad Request)**:
  ```json
  {
    "error": "string (e.g., 'Background not in allowed values')"
  }
  ```
- **Error Response (401 Unauthorized)**:
  ```json
  {
    "error": "Authentication required"
  }
  ```

### User Logout
- **Endpoint**: `POST /auth/logout`
- **Description**: Invalidate user's current session
- **Authentication Required**: Yes
- **Success Response (200 OK)**:
  ```json
  {
    "message": "Successfully logged out"
  }
  ```
- **Error Response (401 Unauthorized)**:
  ```json
  {
    "error": "Authentication required"
  }
  ```