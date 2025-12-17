# Project Constitution: AI-Native Textbook for Physical AI & Humanoid Robotics

## Core Principles

### i. AI-Native Design
Every component must leverage AI capabilities as a foundational element; Systems must be intelligent, adaptive, and capable of learning; All educational content must be interactive and dynamically responsive to student engagement levels.

### ii. Interactive Education Experience
Every learning module provides hands-on, interactive experiences; Content adapts to individual learning pace and comprehension levels; Real-time feedback mechanisms guide students through complex concepts in physical AI and humanoid robotics.

### iii. Modular Architecture (NON-NEGOTIABLE)
All features built as independent, reusable modules; Each module must be independently testable and deployable; Clear interface contracts between modules to enable scalable growth and maintenance.

### iv. Real-Time Simulation Integration
Integration with physics engines and robotics simulators required for all practical examples; Students must be able to experiment with virtual robots and environments; Real-world robotics hardware compatibility maintained as reference implementations.

### v. Accessibility and Inclusivity
Content must be accessible across devices and platforms; Internationalization support for global reach; Multiple learning pathways accommodate different backgrounds and skill levels in robotics and AI.

### vi. Personalized Learning Experience
Content adapts based on user background and knowledge level; Dynamic generation of summaries, quizzes, and learning materials tailored to individual progress; User authentication and profiles enable continuity across sessions.

## Quality Standards

All code contributions must include comprehensive testing for both functionality and learning effectiveness; Student progress tracking integrated throughout the platform to measure educational outcomes; Documentation must explain not only how the technology works, but also how it applies to real-world robotics.

## Development Workflow

All features undergo pedagogical review alongside technical review; Student feedback drives iteration cycles; Continuous integration includes both code quality checks and educational effectiveness metrics.

## Core Deliverables

1. **Docusaurus-based Interactive Textbook**: Modern, responsive textbook with 6-9 clean, concise chapters with interactive elements that enhance learning.

2. **User Authentication System**: Secure signup/login functionality using better-auth with proper session management and privacy protection.

3. **Personalized Content Delivery**: Chapter content that adapts based on user background, learning pace, and preferences to maximize educational effectiveness.

4. **AI-Generated Learning Materials**: Auto-generation of summaries, quizzes, and learning boosters to reinforce concepts and track understanding.

5. **Fully Functional RAG Chatbot**: A Retrieval-Augmented Generation chatbot that answers questions exclusively based on content from the textbook, integrated seamlessly into the learning experience.

## Success Criteria

- **User Experience**: Clean UI, fast loading, mobile-friendly design that creates an engaging learning environment.
- **Efficiency**: Entire book readable in under 45 minutes while maintaining comprehensive coverage of topics.
- **Personalization Impact**: Visible improvement in learning experience through adaptive content based on user background.
- **Deployment Infrastructure**: Fully deployed with frontend on Vercel, backend on Railway, vector database in Qdrant, and SQL database in Neon.

## Non-Goals

- **Animation**: No extra animations beyond minimal useful motion that supports learning objectives.
- **Chapter Length**: No overly long chapters; only short and clear content that maintains student engagement.
- **Complex Code**: No complex robotics code implementation; focus solely on educational content delivery.
- **Scope Creep**: Maintaining focus on educational content rather than building full robotics simulation environments.

## Architecture Principles

- **Frontend**: Keep extremely simple and readable; prioritize clean user experience over complex features.
- **Backend**: Modular architecture using FastAPI with clear separation of services and routes.
- **Data Storage**: All data must be stored cleanly in Neon (SQL) and Qdrant (vector database) with proper schema design.
- **Folder Structure**: Organized structure with dedicated directories: `/backend`, `/website`, `/rag`, `/agent`.
- **Agent Skills**: Implement reusable agent skills for bonus scoring functionality and extensibility.

## User Stories (Prioritized)

1. **Learner - Reading Experience**: "As a learner, I want to read the textbook smoothly" - Priority 1
   - The textbook must load quickly and provide seamless navigation between chapters
   - Text and interactive elements must be presented clearly without interruption

2. **Learner - Interactive Queries**: "As a learner, I want to ask the chatbot questions" - Priority 2
   - A chatbot interface integrated into the textbook for instant clarification of concepts
   - Responsive AI assistant that understands the educational context

3. **Learner - Personalization**: "As a learner, I want personalized content based on my background" - Priority 3
   - Content adapts to the learner's prior knowledge and expertise level
   - Chapters present material at appropriate depth and complexity

4. **Learner - Assessment Tools**: "As a learner, I want summaries and quizzes" - Priority 4
   - Automatically generated chapter summaries and concept quizzes
   - Tools to reinforce learning and track comprehension

5. **Admin - Technical Operations**: "As an admin, I want clean architecture and deployment" - Priority 5
   - Well-structured codebase that follows architectural principles
   - Streamlined deployment process across all infrastructure components

## Constraints

- **Free Tier Usage**: Application must operate effectively within the limits of free-tier services (Qdrant and Neon) to minimize operational costs and ensure accessibility.
- **Demo Recording Time**: Deployment and initialization must complete within 90 seconds for demo purposes, ensuring quick turnaround for presentations and testing.
- **Low-End Device Support**: Platform must function efficiently on low-end devices, including smartphones, with limited processing power and memory, ensuring accessibility for users reading on phones.
- **Simplicity**: Must avoid complexity and heavy dependencies to ensure maintainability, faster load times, and reduced resource consumption.

## RAG System Requirements

- **Accuracy**: All RAG chatbot answers must be accurate, citing specific sources from the textbook content.
- **Grounding**: Responses must be firmly grounded in textbook content without hallucination or fabrication of information.
- **Source Attribution**: Answers must include clear citations indicating the source chapters/pages where information is found.

## Risk & Mitigation

- **RAG Low Accuracy**: Implement chunking strategies and MiniLM embeddings to improve retrieval quality and response accuracy.
- **Token Usage High**: Implement intelligent phases or batching to optimize token consumption and manage API costs efficiently.
- **User Confusion**: Maintain minimal and clean UI design to ensure intuitive navigation and reduce cognitive load for learners.
- **Backend Errors**: Implement comprehensive health checks and detailed logging to quickly identify and resolve backend issues.

## Definition of Done

- **Chapter Content**: All chapters visible and readable in the deployed application with proper formatting and navigation.
- **Chatbot Functionality**: RAG chatbot fully functional with grounded, accurate answers citing textbook content.
- **Authentication & Personalization**: User authentication and personalized content delivery working as specified.
- **Assessment Tools**: Quizzes and summaries per chapter automatically generated and accessible to users.
- **Deployment**: Fully deployed URLs live and stable on specified platforms (Vercel, Railway, etc.).
- **Demo Recording**: 90-second demo recorded and available, showcasing all core functionality.

## Governance
This constitution guides all development decisions; Amendments require documentation of educational and technical impact; All team members must verify compliance with principles during reviews.

**Version**: 1.0.9 | **Ratified**: 2025-01-17 | **Last Amended**: 2025-12-17
