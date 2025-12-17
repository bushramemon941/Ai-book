# Data Model: AI-Native Textbook for Physical AI & Humanoid Robotics

## Overview
This document defines the data models for the AI-Native textbook application, including entities, relationships, and validation rules based on the feature requirements.

## Entity Models

### User
- **Description**: Represents a registered user of the textbook
- **Fields**:
  - `id`: string (UUID) - Unique identifier for the user
  - `email`: string - User's email address, required, unique
  - `name`: string - User's display name, required, max 100 chars
  - `background`: string - User's technical background, required, from predefined options
  - `createdAt`: datetime - Account creation timestamp
  - `updatedAt`: datetime - Last account update timestamp
- **Validation**:
  - Email must be valid email format
  - Background must be one of: ["beginner", "intermediate", "advanced", "researcher", "practitioner"]
- **Relationships**: 
  - One-to-many with UserProgress
  - One-to-many with QuizAttempt

### Chapter
- **Description**: Represents a chapter in the textbook
- **Fields**:
  - `id`: string (UUID) - Unique identifier for the chapter
  - `title`: string - Chapter title, required, max 200 chars
  - `slug`: string - URL-friendly identifier, required, unique
  - `content`: string - Main chapter content in Markdown format
  - `position`: integer - Chapter's position in the textbook sequence
  - `createdAt`: datetime - Creation timestamp
  - `updatedAt`: datetime - Last update timestamp
- **Relationships**:
  - One-to-many with PersonalizedContent
  - One-to-many with ChapterSummary
  - One-to-many with Quiz

### PersonalizedContent
- **Description**: Stores personalized variants of chapter content based on user background
- **Fields**:
  - `id`: string (UUID) - Unique identifier
  - `chapterId`: string - Reference to the parent Chapter
  - `background`: string - The target background level
  - `content`: string - Personalized content variant in Markdown
  - `createdAt`: datetime - Creation timestamp
  - `updatedAt`: datetime - Last update timestamp
- **Validation**:
  - Background must be one of: ["beginner", "intermediate", "advanced", "researcher", "practitioner"]
- **Relationships**:
  - Many-to-one with Chapter

### ChapterSummary
- **Description**: Auto-generated summary for a chapter
- **Fields**:
  - `id`: string (UUID) - Unique identifier
  - `chapterId`: string - Reference to the parent Chapter
  - `summary`: string - Generated summary content
  - `createdAt`: datetime - Generation timestamp
  - `updatedAt`: datetime - Last update timestamp
- **Relationships**:
  - Many-to-one with Chapter

### Quiz
- **Description**: Represents a collection of questions for a chapter
- **Fields**:
  - `id`: string (UUID) - Unique identifier
  - `chapterId`: string - Reference to the parent Chapter
  - `title`: string - Quiz title, optional
  - `createdAt`: datetime - Creation timestamp
  - `updatedAt`: datetime - Last update timestamp
- **Relationships**:
  - One-to-many with QuizQuestion
  - One-to-many with QuizAttempt

### QuizQuestion
- **Description**: Individual question within a quiz
- **Fields**:
  - `id`: string (UUID) - Unique identifier
  - `quizId`: string - Reference to the parent Quiz
  - `question`: string - The question text, required
  - `options`: array of strings - Multiple choice options, required, 2-6 options
  - `correctAnswer`: string - Index or text of correct option, required
  - `explanation`: string - Explanation of the correct answer, optional
  - `difficulty`: string - Difficulty level, default "medium"
  - `position`: integer - Question's position in the quiz
- **Validation**:
  - Difficulty must be one of: ["easy", "medium", "hard"]
  - Must have at least 2 options and no more than 6

### QuizAttempt
- **Description**: Records a user's attempt at a quiz
- **Fields**:
  - `id`: string (UUID) - Unique identifier
  - `quizId`: string - Reference to the Quiz
  - `userId`: string - Reference to the User
  - `answers`: object - User's answers (questionId -> selectedOption)
  - `score`: number - Calculated score (0-100)
  - `completedAt`: datetime - Attempt completion timestamp
- **Relationships**:
  - Many-to-one with Quiz
  - Many-to-one with User

### ChatSession
- **Description**: Represents a conversation session between user and chatbot
- **Fields**:
  - `id`: string (UUID) - Unique identifier
  - `userId`: string - Reference to the User (nullable for anonymous sessions)
  - `createdAt`: datetime - Session creation timestamp
  - `updatedAt`: datetime - Last interaction timestamp
- **Relationships**:
  - One-to-many with ChatMessage

### ChatMessage
- **Description**: Individual message within a chat session
- **Fields**:
  - `id`: string (UUID) - Unique identifier
  - `sessionId`: string - Reference to the ChatSession
  - `sender`: string - Either "user" or "assistant", required
  - `content`: string - The message content, required
  - `timestamp`: datetime - When the message was sent
  - `sources`: array of objects - Citations for assistant responses
- **Validation**:
  - Sender must be one of: ["user", "assistant"]

## System Data Models

### ContentChunk
- **Description**: Represents a chunk of content stored in the vector database for RAG
- **Fields**:
  - `id`: string - Unique identifier in vector DB
  - `text`: string - The actual content text
  - `chapterId`: string - Reference to the source Chapter
  - `sectionTitle`: string - The title of the section
  - `chunkIndex`: integer - Order of the chunk within the chapter
  - `embedding`: vector - The embedding vector (not stored in SQL DB)
  - `metadata`: object - Additional metadata
- **Relationships**:
  - Many-to-one with Chapter

## Validation Rules

### User Validation
1. Email must follow standard email format
2. Background must be selected from predefined options only
3. Names must be between 1 and 100 characters

### Chapter Validation
1. Title and slug must be unique across all chapters
2. Position must be a positive integer
3. Content must be valid Markdown

### Quiz Validation
1. At least one question must be present in each quiz
2. All questions must have a correct answer specified
3. Options must be unique within each question

## State Transitions

### User States
- `registered` → `profile_completed` (when user fills in background info)
- `profile_completed` → `engaged` (when user interacts with content)

### Quiz Attempt States
- `in_progress` → `completed` (when user finishes the quiz)
- `completed` → `reviewed` (when user reviews results)

## Indexing Strategy

### Database Indexes
1. User: index on `email` (unique)
2. Chapter: index on `slug` (unique), `position`
3. PersonalizedContent: composite index on `chapterId` and `background`
4. QuizAttempt: composite index on `userId` and `quizId`
5. ChatSession: index on `userId` and `updatedAt`

## Constraints

### Referential Integrity
1. All foreign key relationships must maintain referential integrity
2. Deleting a Chapter will cascade delete related PersonalizedContent, ChapterSummary, and Quiz entities
3. User deletion will cascade delete related QuizAttempts, ChatSessions, and ChatMessages

### Performance Constraints
1. All queries should return within 500ms for 95% of requests
2. Complex queries involving text search should utilize appropriate indexing
3. Large content fields should be optimized for frequent read operations