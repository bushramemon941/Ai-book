# API Contract: RAG (Retrieval-Augmented Generation) Service

## Base URL
`https://api.your-textbook-domain.com/rag`

## Endpoints

### POST /chat
Submit a question to the RAG system and get a response with citations.

**Headers (optional):**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "message": "What are the main challenges in humanoid robot locomotion?",
  "session_id": "optional-session-uuid",
  "context": {
    "chapter_slug": "locomotion-in-humanoid-robots",
    "user_background": {
      "education": "Bachelor's in Engineering",
      "interests": ["kinematics", "control systems"]
    }
  }
}
```

**Response (200):**
```json
{
  "response": "The main challenges in humanoid robot locomotion include maintaining balance during dynamic movements, adapting to various terrains, and achieving human-like walking patterns. These challenges require sophisticated control algorithms, sensor fusion, and understanding of biomechanics...",
  "sources": [
    {
      "chapter_id": "uuid-string",
      "chapter_title": "Locomotion in Humanoid Robots",
      "page_reference": "Chapter 4, pages 45-62",
      "relevance_score": 0.89
    }
  ],
  "session_id": "new-or-existing-session-uuid",
  "followup_questions": [
    "How do ZMP-based controllers work in humanoid locomotion?",
    "What are the differences between walking and running gaits in humanoid robots?"
  ]
}
```

### POST /chat/stream
Stream the RAG response (Server-Sent Events).

**Headers:**
```
Authorization: Bearer {token}
Content-Type: application/json
```

**Request:**
```json
{
  "message": "Explain the control systems used in humanoid robots",
  "session_id": "optional-session-uuid"
}
```

**Response (text/event-stream):**
```
data: {"token": "The", "sources": null, "complete": false}

data: {"token": " control", "sources": null, "complete": false}

data: {"token": " systems", "sources": null, "complete": false}

...

data: {"token": ".", "sources": [{"chapter_id": "uuid", "chapter_title": "Control Systems", "relevance_score": 0.92}], "complete": true}
```

### GET /sessions
Get list of user chat sessions (requires authentication).

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "sessions": [
    {
      "id": "uuid-string",
      "title": "Locomotion questions",
      "created_at": "2023-10-01T10:30:00Z",
      "updated_at": "2023-10-01T11:45:00Z",
      "message_count": 12
    }
  ]
}
```

### GET /sessions/{session_id}
Get messages from a specific chat session (requires authentication).

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "session_id": "uuid-string",
  "title": "Locomotion questions",
  "messages": [
    {
      "id": "uuid-string",
      "role": "user",
      "content": "What are the main challenges in humanoid robot locomotion?",
      "timestamp": "2023-10-01T10:31:00Z"
    },
    {
      "id": "uuid-string",
      "role": "assistant", 
      "content": "The main challenges in humanoid robot locomotion include...",
      "sources": [
        {
          "chapter_id": "uuid-string",
          "chapter_title": "Locomotion in Humanoid Robots",
          "page_reference": "Chapter 4, pages 45-62",
          "relevance_score": 0.89
        }
      ],
      "timestamp": "2023-10-01T10:31:05Z"
    }
  ]
}
```

### POST /validate-knowledge
Validate that the RAG system has knowledge about specific content.

**Request:**
```json
{
  "queries": [
    "kinematic chains in humanoid robots",
    "ZMP control for biped walking"
  ]
}
```

**Response (200):**
```json
{
  "validations": [
    {
      "query": "kinematic chains in humanoid robots",
      "has_knowledge": true,
      "confidence": 0.92,
      "relevant_chapters": [
        {
          "chapter_id": "uuid-string",
          "chapter_title": "Kinematics of Humanoid Robots",
          "relevance_score": 0.95
        }
      ]
    },
    {
      "query": "ZMP control for biped walking", 
      "has_knowledge": true,
      "confidence": 0.88,
      "relevant_chapters": [
        {
          "chapter_id": "uuid-string", 
          "chapter_title": "Control Systems",
          "relevance_score": 0.91
        }
      ]
    }
  ]
}
```