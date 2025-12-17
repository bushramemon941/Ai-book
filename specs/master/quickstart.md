# Quickstart Guide: AI-Native Textbook for Physical AI & Humanoid Robotics

## Overview
This guide provides a quick setup and development workflow for the AI-Native textbook project. It covers setting up the development environment, running the different components, and basic usage patterns.

## Prerequisites

- Python 3.11 or higher
- Node.js 18 or higher
- npm or yarn package manager
- Git
- Access to API keys for LLM services (OpenAI, Anthropic, or equivalent)

## Project Structure
```
ai-book/                           # Project root
├── website/                       # Docusaurus frontend
├── backend/                       # FastAPI backend services
├── rag/                           # RAG-specific components
├── agent/                         # AI agent capabilities
├── shared/                        # Shared types and utilities
├── .specify/                      # SpecKit tools and templates
└── specs/                         # Feature specifications
```

## Setting Up the Development Environment

### 1. Clone and Initialize the Repository
```bash
git clone <repository-url>
cd ai-book
```

### 2. Set Up Backend Service

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
```

3. Install dependencies:
```bash
pip install -r requirements.txt
```

4. Set up environment variables by creating a `.env` file:
```bash
cp .env.example .env
# Edit .env with your actual configuration values
```

5. Run the backend:
```bash
uvicorn src.main:app --reload --port 8000
```

The backend will be available at `http://localhost:8000`.

### 3. Set Up Frontend (Website)

1. Navigate to the website directory:
```bash
cd website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm start
```

The website will be available at `http://localhost:3000`.

### 4. Set Up RAG Service

1. The RAG components are integrated into the backend service but can be tested separately:
```bash
cd rag
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
```

2. Run RAG tests:
```bash
python -m pytest tests/
```

## Environment Configuration

Create environment files in each service directory with the following variables:

### Backend (.env)
```
DATABASE_URL=postgresql://username:password@localhost:5432/textbook
QDRANT_URL=https://your-cluster.qdrant.io
QDRANT_API_KEY=your-api-key
AUTH_SECRET=your-auth-secret
LLM_PROVIDER=openai  # or anthropic, huggingface, etc.
LLM_API_KEY=your-llm-api-key
```

### Website (.env)
```
REACT_APP_API_URL=http://localhost:8000
REACT_APP_AUTH_DOMAIN=your-auth-domain
```

## Running the Application Locally

### Option 1: Individual Services
Run each service separately for development:

1. Backend: `cd backend && uvicorn src.main:app --reload`
2. Frontend: `cd website && npm start`
3. The application will be available at `http://localhost:3000`

### Option 2: Using Docker Compose (Recommended for Production-like Environment)
```bash
docker-compose up --build
```

## Key Development Workflows

### Adding a New Chapter
1. Create the chapter content in `website/docs/` as a Markdown file
2. Update `website/sidebars.js` to include the new chapter in navigation
3. If needed, add personalized content variants in the backend database
4. Generate or update the chapter summary via the admin interface or API

### Adding Personalized Content
1. Modify the chapter content in the database with variants for different user backgrounds
2. The application will automatically use the appropriate variant based on user profile

### Working with the RAG System
1. When content is added to the textbook, it's automatically indexed in Qdrant
2. Use the `/chat/query` endpoint to test the RAG functionality
3. Monitor response quality and adjust embedding/retrieval parameters as needed

### Testing
Run tests for each component:

Backend tests:
```bash
cd backend
python -m pytest
```

Frontend tests:
```bash
cd website
npm test
```

End-to-end tests:
```bash
cd backend && python -m pytest tests/e2e/
```

## Deployment

### Frontend Deployment (Vercel)
```bash
cd website
vercel --prod
```

### Backend Deployment (Railway)
```bash
# Using Railway CLI
railway up
```

### Environment-Specific Configuration
Update environment variables in deployment platforms:
- Vercel: Settings → Environment Variables
- Railway: Settings → Environment Variables
- Qdrant: Cloud dashboard
- Neon: Project dashboard

## Troubleshooting

### Common Issues

1. **Module Import Errors**: Ensure you're using the correct virtual environment
2. **Database Connection Errors**: Verify DATABASE_URL in your environment variables
3. **Qdrant Connection Errors**: Check QDRANT_URL and QDRANT_API_KEY
4. **Frontend Can't Reach Backend**: Verify REACT_APP_API_URL is set correctly

### Performance Issues
- Monitor API response times and database query performance
- Check vector database performance for similarity searches
- Review embedding generation speed and quality

## Next Steps

1. Review the detailed API contracts in `specs/master/contracts/`
2. Explore the data models in `specs/master/data-model.md`
3. Examine the implementation tasks in `specs/master/tasks.md`
4. Implement the first feature from the task list