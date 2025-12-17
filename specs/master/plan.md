# Implementation Plan: AI-Native Textbook for Physical AI & Humanoid Robotics

**Branch**: `master` | **Date**: 2025-12-17 | **Spec**: specs/master/spec.md
**Input**: Feature specification from `/specs/master/spec.md`

**Note**: This template is filled in by the `/sp.plan` command. See `.specify/templates/commands/plan.md` for the execution workflow.

## Summary

This plan outlines the implementation of a fully AI-Native, interactive, intelligent textbook for physical AI & humanoid robotics. The solution includes a Docusaurus-based frontend, FastAPI backend services, RAG-powered chatbot, and personalized learning experiences. The architecture follows modular design principles with separate components for frontend, backend, RAG, and AI agent capabilities, all deployed on free-tier services (Vercel, Railway, Qdrant, Neon) to ensure cost-effectiveness while maintaining high performance and educational value.

## Technical Context

**Language/Version**: Python 3.11, TypeScript/JavaScript ES2022
**Primary Dependencies**: Docusaurus, FastAPI, better-auth, Langchain/LlamaIndex, Qdrant, Neon PostgreSQL, Sentence-transformers
**Storage**: Neon PostgreSQL (SQL), Qdrant (Vector Database), Static files via Vercel CDN
**Testing**: pytest, Jest, React Testing Library
**Target Platform**: Web application (multi-platform browser support), with mobile-optimized experience
**Project Type**: Web application (frontend + backend + RAG service)
**Performance Goals**: <2s page load time, <500ms API responses, <3s RAG responses, <45min total book reading time
**Constraints**: Free tier service limits (Qdrant, Neon), 90-second demo recording, low-end device support, minimal dependencies
**Scale/Scope**: Target 1000+ concurrent users, 6-9 textbook chapters, 10k+ unique visitors

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

### Compliance Check

**✓ Principle i (AI-Native Design)**: Plan includes RAG chatbot, personalized content, and AI-generated materials as foundational elements
**✓ Principle ii (Interactive Education Experience)**: Implementation includes interactive textbook, quizzes, and real-time chatbot for feedback
**✓ Principle iii (Modular Architecture)**: Plan follows clean folder structure with `/backend`, `/website`, `/rag`, `/agent` separation
**✓ Principle iv (Real-Time Simulation Integration)**: Planned integration with physics engines as per non-goals (not in scope for current phase)
**✓ Principle v (Accessibility and Inclusivity)**: Plan addresses mobile optimization and multi-platform support
**✓ Principle vi (Personalized Learning Experience)**: Includes user authentication, background-based personalization, and progress tracking

### Quality Standards Compliance

**✓ Testing**: Plan includes pytest, Jest, and React Testing Library for comprehensive testing
**✓ Documentation**: Implementation plan includes API contracts and data models for clarity
**✓ Educational Outcomes**: Plan includes tracking for personalization effectiveness and user engagement

### Architecture Alignment

**✓ Frontend**: Docusaurus with clean, simple design aligns with constitution principles
**✓ Backend**: FastAPI with modular services follows architectural guidelines
**✓ Data Storage**: Neon (SQL) and Qdrant (vector) separation aligns with clean storage principles
**✓ Folder Structure**: Plan follows required `/backend`, `/website`, `/rag`, `/agent` structure

### Gate Status: **PASSED** - Ready for Phase 0 research

## Re-evaluated Constitution Check (Post-Design)

### Architecture Compliance Post-Design

**✓ Principle iii (Modular Architecture)**: Design confirmed with clean separation in `/backend`, `/website`, `/rag`, `/agent` directories
**✓ Target Platform**: Web application design supports multi-platform browser access as required
**✓ Performance Goals**: Design includes caching strategies and CDN for <2s load times
**✓ Constraints**: Architecture designed to work within free-tier service limits
**✓ Scale/Scope**: Architecture supports target user numbers and content volume

### API Contract Alignment

**✓ Authentication**: auth-api.md contract follows better-auth integration requirements
**✓ Personalization**: content-api.md supports background-based content personalization
**✓ RAG System**: chat-api.md implements grounded responses with citation requirements
**✓ User Experience**: All contracts designed for fast, efficient interactions

### Data Model Alignment

**✓ User Profiles**: User model includes background field for personalization
**✓ Content Storage**: Chapter and PersonalizedContent models support required functionality
**✓ RAG System**: ContentChunk model designed for vector storage requirements
**✓ Educational Tools**: Quiz and QuizAttempt models support assessment functionality

### Post-Design Gate Status: **PASSED** - Ready for Phase 1 implementation

## Project Structure

### Documentation (this feature)

```text
specs/master/
├── plan.md              # This file (/sp.plan command output)
├── research.md          # Phase 0 output (/sp.plan command)
├── data-model.md        # Phase 1 output (/sp.plan command)
├── quickstart.md        # Phase 1 output (/sp.plan command)
├── contracts/           # Phase 1 output (/sp.plan command)
└── tasks.md             # Phase 2 output (/sp.tasks command - NOT created by /sp.plan)
```

### Source Code (repository root)

```text
ai-book/                           # Project root
├── website/                       # Docusaurus frontend
│   ├── src/                       # Custom React components
│   │   ├── components/            # Reusable UI components
│   │   └── pages/                 # Special pages if needed
│   ├── docs/                      # Textbook content in Markdown
│   ├── static/                    # Static assets (images, etc.)
│   ├── docusaurus.config.js       # Docusaurus configuration
│   ├── sidebars.js                # Navigation configuration
│   └── package.json               # Frontend dependencies
├── backend/                       # FastAPI backend services
│   ├── src/
│   │   ├── models/                # Data models (Pydantic/SQLModel)
│   │   ├── services/              # Business logic
│   │   ├── api/                   # API routes/controllers
│   │   └── auth/                  # Authentication module
│   ├── tests/                     # Backend tests
│   └── requirements.txt           # Backend dependencies
├── rag/                           # RAG-specific components
│   ├── src/
│   │   ├── embedding/             # Embedding generation
│   │   ├── retrieval/             # Content retrieval logic
│   │   └── generation/            # Response generation
│   └── tests/                     # RAG-specific tests
├── agent/                         # AI agent capabilities
│   ├── src/
│   │   ├── skills/                # Reusable agent skills
│   │   └── orchestrator/          # Agent workflow management
│   └── tests/                     # Agent tests
├── shared/                        # Shared types and utilities
│   ├── types/                     # Shared TypeScript definitions
│   └── utils/                     # Shared utility functions
├── .github/
│   └── workflows/                 # GitHub Actions CI/CD
├── .specify/                      # SpecKit tools and templates
└── specs/                         # Feature specifications
```

**Structure Decision**: Web application structure selected to separate concerns as per architecture principles. Frontend uses Docusaurus for documentation-based textbook, while backend handles API, authentication, and business logic. RAG and Agent components are separated for modularity and maintainability.

## Complexity Tracking

> **Fill ONLY if Constitution Check has violations that must be justified**

| Violation | Why Needed | Simpler Alternative Rejected Because |
|-----------|------------|-------------------------------------|
| [e.g., 4th project] | [current need] | [why 3 projects insufficient] |
| [e.g., Repository pattern] | [specific problem] | [why direct DB access insufficient] |
