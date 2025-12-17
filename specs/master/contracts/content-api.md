# API Contract: Textbook Content and Personalization

## Overview
This document defines the API endpoints for textbook content retrieval and personalization based on user background.

## Base URL
`https://api.textbook.example.com/v1` (placeholder - will be replaced with actual deployment URL)

## Authentication
Most endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Endpoints

### List All Chapters
- **Endpoint**: `GET /chapters`
- **Description**: Retrieve a list of all textbook chapters
- **Authentication Required**: No (but authentication enables personalization)
- **Query Parameters**:
  - `limit` (optional): number - Maximum number of chapters to return
  - `offset` (optional): number - Number of chapters to skip
- **Success Response (200 OK)**:
  ```json
  {
    "chapters": [
      {
        "id": "string (UUID)",
        "title": "string",
        "slug": "string",
        "position": "integer",
        "hasPersonalizedContent": "boolean (indicates if personalized variants exist for user's background)",
        "createdAt": "datetime (ISO 8601)"
      }
    ],
    "total": "integer (total number of chapters)",
    "limit": "integer",
    "offset": "integer"
  }
  ```

### Get Chapter by ID
- **Endpoint**: `GET /chapters/{id}`
- **Description**: Retrieve a specific chapter with personalized content based on user background
- **Authentication Required**: No (but required for personalization)
- **Path Parameters**:
  - `id`: string (UUID) - Chapter ID
- **Success Response (200 OK)**:
  ```json
  {
    "id": "string (UUID)",
    "title": "string",
    "slug": "string",
    "position": "integer",
    "content": "string (Markdown content, personalized if user authenticated)",
    "hasPersonalizedContent": "boolean",
    "summary": {
      "id": "string (UUID)",
      "summary": "string (summary content)"
    },
    "createdAt": "datetime (ISO 8601)",
    "updatedAt": "datetime (ISO 8601)"
  }
  ```
- **Error Response (404 Not Found)**:
  ```json
  {
    "error": "Chapter not found"
  }
  ```

### Get Chapter by Slug
- **Endpoint**: `GET /chapters/slug/{slug}`
- **Description**: Retrieve a specific chapter by its slug with personalized content
- **Authentication Required**: No (but required for personalization)
- **Path Parameters**:
  - `slug`: string - Chapter slug
- **Success Response (200 OK)**:
  ```json
  {
    "id": "string (UUID)",
    "title": "string",
    "slug": "string",
    "position": "integer",
    "content": "string (Markdown content, personalized if user authenticated)",
    "hasPersonalizedContent": "boolean",
    "summary": {
      "id": "string (UUID)",
      "summary": "string (summary content)"
    },
    "createdAt": "datetime (ISO 8601)",
    "updatedAt": "datetime (ISO 8601)"
  }
  ```
- **Error Response (404 Not Found)**:
  ```json
  {
    "error": "Chapter not found"
  }
  ```

### Get Chapter Summary
- **Endpoint**: `GET /chapters/{id}/summary`
- **Description**: Retrieve the auto-generated summary for a specific chapter
- **Authentication Required**: No
- **Path Parameters**:
  - `id`: string (UUID) - Chapter ID
- **Success Response (200 OK)**:
  ```json
  {
    "id": "string (UUID)",
    "chapterId": "string (UUID)",
    "summary": "string (summary content)",
    "createdAt": "datetime (ISO 8601)",
    "updatedAt": "datetime (ISO 8601)"
  }
  ```
- **Error Response (404 Not Found)**:
  ```json
  {
    "error": "Chapter or summary not found"
  }
  ```

### Get Chapter Quizzes
- **Endpoint**: `GET /chapters/{id}/quizzes`
- **Description**: Retrieve available quizzes for a specific chapter
- **Authentication Required**: No
- **Path Parameters**:
  - `id`: string (UUID) - Chapter ID
- **Success Response (200 OK)**:
  ```json
  {
    "quizzes": [
      {
        "id": "string (UUID)",
        "chapterId": "string (UUID)",
        "title": "string",
        "questionCount": "integer",
        "createdAt": "datetime (ISO 8601)",
        "updatedAt": "datetime (ISO 8601)"
      }
    ]
  }
  ```
- **Error Response (404 Not Found)**:
  ```json
  {
    "error": "Chapter not found"
  }
  ```

### Get Quiz Questions
- **Endpoint**: `GET /quizzes/{id}`
- **Description**: Retrieve questions for a specific quiz
- **Authentication Required**: No
- **Path Parameters**:
  - `id`: string (UUID) - Quiz ID
- **Success Response (200 OK)**:
  ```json
  {
    "id": "string (UUID)",
    "chapterId": "string (UUID)",
    "title": "string",
    "questions": [
      {
        "id": "string (UUID)",
        "question": "string",
        "options": ["string"],
        "difficulty": "string (easy|medium|hard)",
        "position": "integer"
      }
    ],
    "createdAt": "datetime (ISO 8601)",
    "updatedAt": "datetime (ISO 8601)"
  }
  ```
- **Error Response (404 Not Found)**:
  ```json
  {
    "error": "Quiz not found"
  }
  ```

### Submit Quiz Answers
- **Endpoint**: `POST /quizzes/{id}/submit`
- **Description**: Submit answers for a quiz and receive score
- **Authentication Required**: Yes
- **Path Parameters**:
  - `id`: string (UUID) - Quiz ID
- **Request Body**:
  ```json
  {
    "answers": {
      "questionId1": "selectedOptionIndex",
      "questionId2": "selectedOptionIndex"
    }
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "attemptId": "string (UUID)",
    "score": "number (0-100)",
    "totalQuestions": "integer",
    "correctAnswers": "integer",
    "detailedResults": [
      {
        "questionId": "string (UUID)",
        "question": "string",
        "givenAnswer": "string",
        "correctAnswer": "string",
        "isCorrect": "boolean",
        "explanation": "string (optional)"
      }
    ]
  }
  ```
- **Error Response (400 Bad Request)**:
  ```json
  {
    "error": "Invalid answers format or missing required fields"
  }
- **Error Response (401 Unauthorized)**:
  ```json
  {
    "error": "Authentication required"
  }
  ```
- **Error Response (404 Not Found)**:
  ```json
  {
    "error": "Quiz not found"
  }
  ```