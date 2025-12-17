# API Contract: Content Service

## Base URL
`https://api.your-textbook-domain.com/content`

## Endpoints

### GET /chapters
Get list of available chapters with basic information.

**Query Parameters:**
- `category` (optional): Filter by category (e.g., "kinematics", "control")
- `difficulty` (optional): Filter by difficulty (1-5)
- `limit` (optional): Number of results to return (default: 20)
- `offset` (optional): Offset for pagination (default: 0)

**Response (200):**
```json
{
  "chapters": [
    {
      "id": "uuid-string",
      "title": "Introduction to Humanoid Robotics",
      "slug": "introduction-to-humanoid-robotics",
      "position": 1,
      "word_count": 1200,
      "difficulty": 2,
      "category": "introduction",
      "summary": "An overview of humanoid robotics, its history and applications..."
    }
  ],
  "total": 9,
  "limit": 20,
  "offset": 0
}
```

### GET /chapters/{slug}
Get a specific chapter by slug, with personalization based on user profile.

**Headers (optional):**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "id": "uuid-string",
  "title": "Introduction to Humanoid Robotics",
  "slug": "introduction-to-humanoid-robotics",
  "position": 1,
  "difficulty": 2,
  "category": "introduction",
  "content": "# Introduction to Humanoid Robotics ...",
  "personalized_content": "# Introduction to Humanoid Robotics tailored for advanced users ...",
  "reading_time_minutes": 5,
  "previous_chapter": {
    "id": "uuid-string",
    "title": "Previous Chapter",
    "slug": "previous-chapter-slug"
  },
  "next_chapter": {
    "id": "uuid-string",
    "title": "Next Chapter",
    "slug": "next-chapter-slug"
  }
}
```

### GET /chapters/{slug}/progress
Get user progress for a specific chapter (requires authentication).

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "chapter_id": "uuid-string",
  "progress_percentage": 75,
  "time_spent_seconds": 1200,
  "status": "in_progress",
  "last_accessed": "2023-10-01T14:30:00Z",
  "score": 0.85
}
```

### PUT /chapters/{slug}/progress
Update user progress for a specific chapter (requires authentication).

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "progress_percentage": 80,
  "time_spent_seconds": 1320,
  "status": "in_progress"
}
```

**Response (200):**
```json
{
  "message": "Progress updated successfully"
}
```

### GET /chapters/{slug}/summary
Get auto-generated summary for a chapter (requires authentication).

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "chapter_id": "uuid-string",
  "summary": "This chapter covered the fundamental concepts of humanoid robotics...",
  "key_points": [
    "Definition of humanoid robotics",
    "Historical development",
    "Key applications"
  ],
  "personalized_for": "intermediate"
}
```

### GET /chapters/{slug}/quiz
Get the quiz for a specific chapter (requires authentication).

**Headers:**
```
Authorization: Bearer {token}
```

**Response (200):**
```json
{
  "id": "uuid-string",
  "chapter_id": "uuid-string",
  "title": "Chapter Quiz",
  "description": "Test your understanding of the chapter concepts",
  "questions": [
    {
      "id": "uuid-string",
      "question_text": "What is the primary goal of humanoid robotics?",
      "question_type": "multiple_choice",
      "options": [
        "To replace humans in all tasks",
        "To create machines that resemble and behave like humans",
        "To develop stronger robots",
        "To reduce manufacturing costs"
      ],
      "difficulty": 2
    }
  ]
}
```

### POST /chapters/{slug}/quiz/submit
Submit answers for a chapter quiz (requires authentication).

**Headers:**
```
Authorization: Bearer {token}
```

**Request:**
```json
{
  "answers": [
    {
      "question_id": "uuid-string",
      "answer_text": "To create machines that resemble and behave like humans"
    }
  ]
}
```

**Response (200):**
```json
{
  "quiz_id": "uuid-string",
  "score": 0.85,
  "total_questions": 5,
  "correct_answers": 4,
  "feedback": [
    {
      "question_id": "uuid-string",
      "is_correct": true,
      "explanation": "The primary goal of humanoid robotics is indeed to create machines that..."
    }
  ]
}
```