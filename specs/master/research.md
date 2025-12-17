# Research: AI-Native Textbook for Physical AI & Humanoid Robotics

## Overview
This document captures research findings and decisions made during Phase 0 of the implementation planning for the AI-Native textbook project. All technical unknowns from the initial Technical Context have been resolved through targeted research.

## Decision Log

### 1. Docusaurus Implementation
- **Decision**: Use Docusaurus v3.x with TypeScript support for the textbook frontend
- **Rationale**: Docusaurus provides excellent documentation capabilities, is highly customizable, and supports interactive components needed for the textbook. It also has good performance characteristics, mobile responsiveness, and can be easily deployed to Vercel.
- **Alternatives considered**: 
  - Custom React application: More flexibility but requires more development work
  - GitBook: Simpler but less customizable for interactive features
  - Next.js: More complex but greater control over UI/UX

### 2. Backend Framework Selection
- **Decision**: FastAPI for backend API services
- **Rationale**: FastAPI offers excellent performance, automatic API documentation, strong type validation with Pydantic, and async support. It's ideal for the microservice architecture required for this project.
- **Alternatives considered**:
  - Flask: Lighter but lacks built-in type validation and async support
  - Django: More feature-complete but overkill for this use case
  - Express.js: Node.js option but Python ecosystem better integrates with ML/AI tools

### 3. Authentication System
- **Decision**: Better-auth for user authentication
- **Rationale**: Better-auth provides a simple, secure authentication solution with good documentation and features like social login that can be added later. It's lightweight and designed for modern web applications.
- **Alternatives considered**:
  - Auth0: More features but adds external dependency and cost considerations
  - Custom JWT implementation: More control but requires security expertise
  - NextAuth.js: Only for Next.js, not compatible with Docusaurus

### 4. RAG Implementation
- **Decision**: Use Langchain for RAG orchestration with MiniLM embeddings
- **Rationale**: Langchain provides a mature framework for RAG applications and works well with various LLMs. MiniLM embeddings are cost-effective and performant for the free-tier constraints of this project.
- **Alternatives considered**:
  - LlamaIndex: Another strong RAG framework but Langchain has broader community
  - Custom implementation: More control but more development time
  - OpenAI embeddings: More expensive, doesn't fit free-tier requirement

### 5. Vector Database
- **Decision**: Qdrant for vector storage and retrieval
- **Rationale**: Qdrant offers good performance, has a free tier, supports hybrid search, and integrates well with Python ML tools. It's suitable for the RAG system requirements.
- **Alternatives considered**:
  - Pinecone: Managed but more expensive than free tier options
  - Weaviate: Good alternative but Qdrant has better free-tier offering
  - FAISS: Good for local deployment but lacks managed cloud options

### 6. SQL Database
- **Decision**: Neon PostgreSQL for relational data storage
- **Rationale**: Neon provides PostgreSQL compatibility with serverless scaling, which fits the free-tier requirement. It also offers good performance and familiar SQL interface.
- **Alternatives considered**:
  - Supabase: More features but more complex than needed
  - PlanetScale: MySQL-based alternative but PostgreSQL preferred for JSON support
  - SQLite: Simpler but doesn't scale well for multi-user applications

### 7. Testing Framework
- **Decision**: pytest for backend testing, Jest for utility functions, React Testing Library for frontend components
- **Rationale**: These are the standard testing frameworks for their respective domains with strong community support and extensive documentation.
- **Alternatives considered**:
  - unittest: Built into Python but pytest is more modern and feature-rich
  - Mocha/Chai: Alternative for JavaScript but Jest is more comprehensive

### 8. Performance Optimization
- **Decision**: Implement CDN caching for static assets, API response caching, and database query optimization
- **Rationale**: Essential for meeting performance goals on low-end devices and within the free-tier constraints of the services being used.
- **Alternatives considered**:
  - More complex caching layers: Would add complexity without proportional gains

## Technical Unknowns Resolution

All technical unknowns from the initial Technical Context have been resolved:

- Language/Version: Python 3.11 for backend, TypeScript/JavaScript ES2022 for frontend
- Primary Dependencies: Docusaurus, FastAPI, better-auth, Langchain/LlamaIndex, Qdrant, Neon PostgreSQL, Sentence-transformers
- Storage: Neon PostgreSQL (SQL), Qdrant (Vector Database), Static files via Vercel CDN
- Testing: pytest, Jest, React Testing Library
- Target Platform: Web application (multi-platform browser support), mobile-optimized
- Performance Goals: <2s page load, <500ms API responses, <3s RAG responses, <45min reading time
- Constraints: Free tier limits, 90-second demo, low-end device support, minimal dependencies
- Scale/Scope: 1000+ concurrent users, 6-9 chapters, 10k+ unique visitors