# Quickstart Guide: AI-Native Textbook for Physical AI & Humanoid Robotics

## Prerequisites

- Python 3.11+ 
- Node.js 18+
- Docker (for local development)
- Git

## Setup Instructions

### 1. Clone the Repository
```bash
git clone <REPO_URL>
cd ai-textbook
```

### 2. Backend Setup
```bash
# Navigate to backend
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your configuration (Neon DB URL, Qdrant config, etc.)

# Run the backend server
python -m src.main
```

### 3. Frontend Setup
```bash
# In a new terminal, navigate to website
cd website

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env
# Edit .env with your backend API URL

# Run the development server
npm run start
```

### 4. RAG System Setup
```bash
# In a new terminal, navigate to rag
cd rag

# Install dependencies
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your Qdrant and Neon config

# Initialize the embedding database
python -m src.embedding_engine --init
```

### 5. Initialize the Database
```bash
# From the backend directory
cd backend
python -m src.models.init_db
```

## Local Development

### Running All Services
Use the provided docker-compose file to run all services at once:

```bash
docker-compose up --build
```

### Adding New Textbook Content
1. Create new markdown files in `website/docs/`
2. Update `website/sidebars.js` to include the new content in navigation
3. Run `npm run build` to process the new content
4. The RAG system will automatically process new content on the next indexing run

### Data Models
All data models are defined in `backend/src/models/`. Update the models and run database migrations as needed.

### API Endpoints
Backend API documentation is available at `http://localhost:8000/docs` when running in development.

## Deployment

### Frontend (to Vercel)
```bash
cd website
vercel --prod
```

### Backend (to Railway)
1. Connect your Railway account
2. Create a new project and select the `backend` directory
3. Configure environment variables in the Railway dashboard
4. Deploy using the connected GitHub repository

### Environment Variables
Key environment variables needed for deployment:

**Backend (.env):**
- `DATABASE_URL`: Neon PostgreSQL connection string
- `QDRANT_URL`: Qdrant vector database URL
- `QDRANT_API_KEY`: Qdrant API key (if applicable)
- `AUTH_SECRET`: Secret for authentication
- `OPENAI_API_KEY`: For any OpenAI-based features (optional)

**Frontend (.env):**
- `REACT_APP_API_URL`: Backend API URL
- `REACT_APP_AUTH_DOMAIN`: Authentication domain

## Testing

### Backend Tests
```bash
# Run all backend tests
cd backend
python -m pytest tests/

# Run specific test category
python -m pytest tests/unit/
python -m pytest tests/integration/
python -m pytest tests/contract/
```

### Frontend Tests
```bash
# Run all frontend tests
cd website
npm test

# Run end-to-end tests
npm run e2e
```

## Troubleshooting

### Common Issues
1. **Database Connection Issues**: Verify your Neon connection string and ensure the database is accessible.
2. **Embedding Generation Problems**: Check Qdrant connectivity and ensure you have enough free tier quota.
3. **Authentication Not Working**: Ensure `AUTH_SECRET` is properly set and consistent across services.

### Performance Optimization
- For better RAG response times, consider pre-generating embeddings for all content
- Use CDN for static assets to improve loading times
- Implement caching in the backend API for frequently requested content