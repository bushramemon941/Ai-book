# API Contract: RAG Chatbot

## Overview
This document defines the API endpoints for the Retrieval-Augmented Generation (RAG) chatbot that answers questions based on textbook content.

## Base URL
`https://api.textbook.example.com/v1` (placeholder - will be replaced with actual deployment URL)

## Authentication
All endpoints require authentication via JWT token in the Authorization header:
```
Authorization: Bearer <jwt_token>
```

## Endpoints

### Submit Query to Chatbot
- **Endpoint**: `POST /chat/query`
- **Description**: Submit a question to the RAG chatbot and receive a response with citations
- **Authentication Required**: Yes
- **Request Body**:
  ```json
  {
    "message": "string (required) - The user's question or message",
    "sessionId": "string (optional, UUID) - Existing session ID, if continuing a conversation",
    "includeSources": "boolean (optional, default: true) - Whether to include source citations"
  }
  ```
- **Success Response (200 OK)**:
  ```json
  {
    "response": {
      "id": "string (UUID)",
      "message": "string - The chatbot's response",
      "sources": [
        {
          "chapterId": "string (UUID)",
          "chapterTitle": "string",
          "text": "string - The source text snippet",
          "pageOrSection": "string - Reference to page or section"
        }
      ],
      "timestamp": "datetime (ISO 8601)"
    },
    "sessionId": "string (UUID) - The session ID for this conversation"
  }
  ```
- **Error Response (400 Bad Request)**:
  ```json
  {
    "error": "string (e.g., 'Message is required')"
  }
  ```
- **Error Response (401 Unauthorized)**:
  ```json
  {
    "error": "Authentication required"
  }
  ```
- **Error Response (429 Too Many Requests)**:
  ```json
  {
    "error": "Rate limit exceeded, please try again later"
  }
  ```

### Get Chat History
- **Endpoint**: `GET /chat/history`
- **Description**: Retrieve the user's chat history with the RAG chatbot
- **Authentication Required**: Yes
- **Query Parameters**:
  - `limit` (optional): number - Maximum number of conversations to return (default: 10)
  - `offset` (optional): number - Number of conversations to skip
- **Success Response (200 OK)**:
  ```json
  {
    "conversations": [
      {
        "sessionId": "string (UUID)",
        "title": "string - Generated title based on first query",
        "lastMessageAt": "datetime (ISO 8601)",
        "messageCount": "number"
      }
    ],
    "total": "integer - Total number of conversations",
    "limit": "integer",
    "offset": "integer"
  }
  ```
- **Error Response (401 Unauthorized)**:
  ```json
  {
    "error": "Authentication required"
  }
  ```

### Get Specific Chat Session
- **Endpoint**: `GET /chat/history/{sessionId}`
- **Description**: Retrieve the full message history for a specific chat session
- **Authentication Required**: Yes
- **Path Parameters**:
  - `sessionId`: string (UUID) - The session ID to retrieve
- **Success Response (200 OK)**:
  ```json
  {
    "sessionId": "string (UUID)",
    "title": "string - Generated title based on first query",
    "messages": [
      {
        "id": "string (UUID)",
        "sender": "string ('user' or 'assistant')",
        "message": "string - The message content",
        "timestamp": "datetime (ISO 8601)",
        "sources": [
          {
            "chapterId": "string (UUID)",
            "chapterTitle": "string",
            "text": "string - The source text snippet",
            "pageOrSection": "string - Reference to page or section"
          }
        ]
      }
    ],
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
- **Error Response (404 Not Found)**:
  ```json
  {
    "error": "Chat session not found or does not belong to user"
  }
  ```

### Clear Chat History
- **Endpoint**: `DELETE /chat/history`
- **Description**: Delete all chat history for the user
- **Authentication Required**: Yes
- **Success Response (200 OK)**:
  ```json
  {
    "message": "Chat history cleared successfully",
    "deletedCount": "number - Number of sessions deleted"
  }
  ```
- **Error Response (401 Unauthorized)**:
  ```json
  {
    "error": "Authentication required"
  }
  ```

### Clear Specific Chat Session
- **Endpoint**: `DELETE /chat/history/{sessionId}`
- **Description**: Delete a specific chat session
- **Authentication Required**: Yes
- **Path Parameters**:
  - `sessionId`: string (UUID) - The session ID to delete
- **Success Response (200 OK)**:
  ```json
  {
    "message": "Chat session deleted successfully"
  }
  ```
- **Error Response (401 Unauthorized)**:
  ```json
  {
    "error": "Authentication required"
  }
- **Error Response (404 Not Found)**:
  ```json
  {
    "error": "Chat session not found or does not belong to user"
  }
  ```