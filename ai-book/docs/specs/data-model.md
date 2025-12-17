# Data Model: AI-Native Textbook for Physical AI & Humanoid Robotics

## 1. User Entity

### Fields
- `id`: UUID, primary key
- `email`: String, unique, not null
- `name`: String, not null
- `password_hash`: String, not null (for registered users)
- `background`: JSON, stores user's technical background and preferences
- `created_at`: DateTime, not null, default now()
- `updated_at`: DateTime, not null, default now()
- `last_login`: DateTime

### Relationships
- `user_progress` (1-to-many): User's progress in different chapters
- `user_preferences` (1-to-1): User's personalization settings

### Validation Rules
- Email must be valid format
- Password must meet minimum security requirements
- Background must follow predefined schema

## 2. Chapter Entity

### Fields
- `id`: UUID, primary key
- `title`: String, not null
- `slug`: String, unique, not null (for URLs)
- `content`: Text, not null (the chapter content)
- `position`: Integer, not null (chapter order)
- `word_count`: Integer (for reading time estimation)
- `difficulty`: Integer (1-5 scale)
- `category`: String (e.g., "kinematics", "control", "sensing")
- `created_at`: DateTime, not null, default now()
- `updated_at`: DateTime, not null, default now()

### Relationships
- `chapter_progress` (1-to-many): Progress tracking for each user
- `quiz` (1-to-1): Associated quiz for this chapter
- `embeddings` (1-to-many): Vector embeddings for this chapter

### Validation Rules
- Title and slug must not be empty
- Position must be positive integer
- Difficulty must be between 1 and 5

## 3. UserProgress Entity

### Fields
- `id`: UUID, primary key
- `user_id`: UUID, foreign key to users table
- `chapter_id`: UUID, foreign key to chapters table
- `status`: String (enum: "not_started", "in_progress", "completed")
- `progress_percentage`: Integer, between 0-100
- `time_spent_seconds`: Integer
- `last_accessed`: DateTime
- `score`: Float (for quizzes, if applicable)
- `completed_at`: DateTime

### Relationships
- `user` (many-to-1): Associated user
- `chapter` (many-to-1): Associated chapter

### Validation Rules
- Each user can only have one progress record per chapter
- Progress percentage must be between 0 and 100

## 4. Quiz Entity

### Fields
- `id`: UUID, primary key
- `chapter_id`: UUID, foreign key to chapters table (one quiz per chapter)
- `title`: String, not null
- `description`: Text
- `created_at`: DateTime, not null, default now()
- `updated_at`: DateTime, not null, default now()

### Relationships
- `chapter` (many-to-1): Associated chapter
- `quiz_questions` (1-to-many): Questions in this quiz

### Validation Rules
- Each chapter can only have one quiz

## 5. QuizQuestion Entity

### Fields
- `id`: UUID, primary key
- `quiz_id`: UUID, foreign key to quizzes table
- `question_text`: Text, not null
- `question_type`: String (enum: "multiple_choice", "true_false", "short_answer")
- `options`: JSON (for multiple choice: array of possible answers)
- `correct_answer`: Text, not null
- `explanation`: Text (explanation of correct answer)
- `difficulty`: Integer (1-5 scale)
- `position`: Integer, not null (question order)

### Relationships
- `quiz` (many-to-1): Associated quiz
- `user_answers` (1-to-many): User responses to this question

### Validation Rules
- Question text must not be empty
- Options must be provided for multiple choice questions

## 6. UserAnswer Entity

### Fields
- `id`: UUID, primary key
- `user_id`: UUID, foreign key to users table
- `question_id`: UUID, foreign key to quiz_questions table
- `quiz_session_id`: UUID (to group answers from same quiz session)
- `answer_text`: Text, not null
- `is_correct`: Boolean, not null
- `answered_at`: DateTime, not null, default now()
- `time_taken_ms`: Integer (time to answer)

### Relationships
- `user` (many-to-1): Associated user
- `question` (many-to-1): Associated quiz question

### Validation Rules
- Answer text must not be empty

## 7. Embedding Entity

### Fields
- `id`: UUID, primary key
- `chapter_id`: UUID, foreign key to chapters table
- `content_chunk`: Text, not null (the chunk of content that was embedded)
- `embedding`: Vector, not null (the vector representation)
- `chunk_index`: Integer, not null (order of chunk in chapter)
- `token_count`: Integer (number of tokens in chunk)
- `created_at`: DateTime, not null, default now()

### Relationships
- `chapter` (many-to-1): Associated chapter

### Validation Rules
- Content chunk must not be empty
- Token count must be positive
- Embedding must have correct dimensions

## 8. UserPreference Entity

### Fields
- `id`: UUID, primary key
- `user_id`: UUID, foreign key to users table, unique
- `content_level_preference`: String (enum: "beginner", "intermediate", "advanced")
- `reading_speed`: Integer (words per minute)
- `interface_language`: String (default "en")
- `accessibility_options`: JSON (e.g., high contrast, larger text)
- `notification_preferences`: JSON (email, push, etc.)
- `created_at`: DateTime, not null, default now()
- `updated_at`: DateTime, not null, default now()

### Relationships
- `user` (many-to-1): Associated user

### Validation Rules
- Each user can only have one preference record
- Content level must be one of the defined values

## 9. ChatSession Entity

### Fields
- `id`: UUID, primary key
- `user_id`: UUID, foreign key to users table, nullable (for anon users)
- `title`: String (auto-generated from first question or user-edited)
- `created_at`: DateTime, not null, default now()
- `updated_at`: DateTime, not null, default now()

### Relationships
- `user` (many-to-1): Associated user (optional)
- `chat_messages` (1-to-many): Messages in this session

### Validation Rules
- Title must not be empty

## 10. ChatMessage Entity

### Fields
- `id`: UUID, primary key
- `session_id`: UUID, foreign key to chat_sessions table
- `role`: String (enum: "user", "assistant")
- `content`: Text, not null
- `sources`: JSON (citations/references from textbook)
- `created_at`: DateTime, not null, default now()

### Relationships
- `session` (many-to-1): Associated chat session

### Validation Rules
- Content must not be empty
- Role must be either "user" or "assistant"