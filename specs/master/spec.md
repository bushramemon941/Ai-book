# Feature Specification: AI-Native Textbook for Physical AI & Humanoid Robotics

## 1. Overview

Build a fully AI-Native, interactive, intelligent textbook that teaches the physical AI & humanoid Robotics Course. The product must be fast, simple, beautiful, and like real AI-powered education platform - not just a book.

## 2. Core Deliverables

1. A Docusaurus-based interactive textbook with 6-9 short, clean, modern chapters
2. User authentication (signup/login) using better-auth
3. Personalized chapter content based on user background
4. Auto-generated summaries, quizzes and learning boosters
5. A fully functional RAG chatbot answering questions only from the book

## 3. Success Criteria

- Clean UI, fast loading, mobile-friendly
- Book readable in < 45 minutes total
- Personalization visibly improves text
- Fully deployed with:
  - Frontend in Vercel
  - Backend in Railway
  - Vector in Qdrant
  - Database in Neon

## 4. Architecture Principles

- Keep frontend extremely simple, readable
- Keep backend modular (FastAPI + service + routes)
- All data must be stored cleanly in Neon + Qdrant
- Use clean folder structure: `/backend` `/website` `/rag` `/agent`
- Use reusable agent skills for bonus scoring

## 5. User Stories (Prioritized)

1. As a learner I want to read the textbook smoothly.
2. As a learner, I want to ask the chatbot questions.
3. As a learner, I want personalized content based on my background.
4. As a learner, I want summaries + quizzes.
5. As an admin, I want clean architecture and deployment.

## 6. Constraints

- Must work on free tiers (Qdrant + Neon)
- Must deploy within 90 seconds demo recording
- Must support low-end devices (users reading on phones)
- Must avoid complexity and heavy dependencies

## 7. RAG System Requirements

- RAG answers must be accurate, cited and grounded

## 8. Risk & Mitigation

- RAG low accuracy: use chunking + MiniLM embeddings
- Token usage high: implement intelligent phases
- User confusion: keep UI minimal and clean
- Backend Errors: add health checks + logging

## 9. Definition of Done

- All chapters visible and readable
- Chatbot fully functional with grounded answers
- Auth + personalization working
- Quizzes + summaries per chapter generated
- Fully deployed URLs live and stable
- 90-seconds demo recorded

## Clarifications

### Session 2025-12-17

- Q: How does the personalization system work? → A: User selects background from predefined options during signup
- Q: What accuracy threshold defines RAG system quality? → A: Accuracy threshold of 90% precision for citations
- Q: What user data should be collected during registration? → A: Email, name, and background field only
- Q: What type of reading time does the 45-minute target refer to? → A: Average comprehensive reading time
- Q: What CI/CD approach should be used for deployment? → A: Single GitHub Actions workflow deploying all services