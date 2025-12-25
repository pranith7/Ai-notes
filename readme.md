# SmartNotes - AI-Powered Note-Taking Application

A full-stack web application that leverages semantic search and AI embeddings to intelligently organize and retrieve notes. Built with React, FastAPI, PostgreSQL with pgvector, and Docker.

## Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Note Management**: Create, read, update, and delete personal notes
- **AI-Powered Semantic Search**: Find notes based on meaning, not just keywords
  - Uses sentence-transformers (all-MiniLM-L6-v2) for embeddings
  - Cosine similarity search via pgvector
- **Modern UI**: Clean, responsive interface with Tailwind CSS
- **Full Containerization**: Docker Compose for seamless deployment

## Tech Stack

### Frontend
- React 19 with TypeScript
- Vite for bundling
- Tailwind CSS for styling
- Lucide React for icons

### Backend
- FastAPI for REST API
- SQLModel for ORM
- PostgreSQL with pgvector for semantic search
- sentence-transformers for embeddings
- passlib + bcrypt for password hashing
- python-jose for JWT authentication

### Database
- PostgreSQL 16 with pgvector extension
- Vector embeddings (384 dimensions from all-MiniLM-L6-v2)

### DevOps
- Docker & Docker Compose
- Multi-stage builds for optimized images

## Prerequisites

- Docker and Docker Compose installed
- Git (for cloning the repository)

## Quick Start

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd justbaat-assignment
```

### 2. Run with Docker Compose
```bash
docker-compose up
```

This will:
- Build and start the PostgreSQL database (port 5432)
- Build and start the backend server (port 8000)
- Build and start the frontend (port 3000)

### 3. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs

## Project Structure

```
justbaat-assignment/
├── backend/
│   ├── core/
│   │   ├── ai.py              # Embedding generation
│   │   ├── database.py        # Database setup
│   │   └── security.py        # Auth & password hashing
│   ├── routes/
│   │   ├── auth.py            # Authentication endpoints
│   │   └── notes.py           # Notes & search endpoints
│   ├── models.py              # SQLModel definitions
│   ├── main.py                # FastAPI app
│   ├── requirements.txt        # Python dependencies
│   └── Dockerfile
├── frontend/
│   ├── src/
│   │   ├── components/        # React components
│   │   ├── context/           # AuthContext
│   │   ├── services/          # API service
│   │   ├── types/             # TypeScript types
│   │   ├── App.tsx
│   │   └── main.tsx
│   ├── package.json
│   ├── vite.config.ts
│   ├── tailwind.config.ts
│   └── Dockerfile
├── tests/
│   └── test_flow.py           # Integration tests
├── docker-compose.yml
└── README.md
```

## API Endpoints

### Authentication
- `POST /auth/register` - Register a new user
- `POST /auth/login` - Login and get JWT token

### Notes Management
- `POST /notes/` - Create a new note
- `GET /notes/` - Get all notes for current user
- `GET /notes/{note_id}` - Get specific note
- `PUT /notes/{note_id}` - Update a note
- `DELETE /notes/{note_id}` - Delete a note
- `DELETE /notes/` - Delete all notes
- `GET /notes/search/?q=<query>` - Semantic search

## Usage

### Register & Login
1. Navigate to http://localhost:3000
2. Click "Sign up" and enter username, email, and password
3. After registration, sign in with your credentials

### Create Notes
1. Click "Create Note" button
2. Enter title and content
3. Click "Create Note" to save

### Search Notes
1. Use the "Semantic Search" box
2. Enter natural language queries (e.g., "animals", "AI concepts")
3. Results are ranked by semantic relevance

## Running Integration Tests

```bash
# Start the application
docker-compose up

# In another terminal, run the test script
python tests/test_flow.py
```

## Key Implementation Details

### Password Security
- Passwords exceeding 72 bytes are hashed with SHA256 before bcrypt
- Uses bcrypt with automatic salt generation
- Password verification is constant-time

### Semantic Search
- Embeddings generated using all-MiniLM-L6-v2 model (384 dimensions)
- Stored in PostgreSQL using pgvector
- Uses cosine distance for similarity ranking

### Authentication
- JWT tokens with 30-minute expiration
- Tokens stored in localStorage on frontend
- Protected routes require valid token

## Environment Variables

The application uses the following defaults (can be overridden):

**Backend**:
- `DATABASE_URL`: `postgresql://user:password@db:5432/notes_db`
- `SECRET_KEY`: "supersecretkey_change_me_in_production" (⚠️ Change in production!)

**Frontend**:
- `BASE_URL`: `http://localhost:8000`

## Troubleshooting

### Port Already in Use
If ports 3000, 8000, or 5432 are in use:
```bash
# Change ports in docker-compose.yml or kill existing processes
lsof -i :3000  # Find process on port 3000
kill -9 <PID>
```

### Database Connection Errors
Ensure PostgreSQL container is healthy:
```bash
docker-compose ps
docker logs justbaat-assignment-db-1
```

### Bcrypt Errors
If you see bcrypt version errors, the dependencies may need rebuilding:
```bash
docker-compose down
docker-compose build --no-cache
docker-compose up
```

## Future Improvements

1. **Authentication**
   - Refresh token rotation
   - Social login (OAuth)
   - Two-factor authentication

2. **Search & AI**
   - Full-text search fallback
   - Custom re-ranking models
   - Filter by date/tags
   - Search history

3. **Notes Management**
   - Collaborative note sharing
   - Rich text editor with markdown support
   - Note categories/tags
   - Export to PDF/Markdown

4. **Performance**
   - Redis caching for frequent searches
   - Database query optimization
   - Pagination for note lists

5. **Security**
   - Rate limiting
   - CSRF protection
   - Helmet.js headers
   - Environment-based configuration

6. **Testing**
   - Unit tests for backend routes
   - E2E tests with Cypress/Playwright
   - Load testing

7. **Deployment**
   - CI/CD pipeline (GitHub Actions)
   - Production environment setup
   - Error tracking (Sentry)
   - Monitoring and logging

## Development Notes

### Adding Dependencies

**Backend**:
```bash
# Edit backend/requirements.txt, then rebuild
docker-compose build backend
```

**Frontend**:
```bash
# Edit frontend/package.json, then rebuild
docker-compose build frontend
```

### Hot Reload
Both frontend and backend support hot reload during development:
- Backend: FastAPI with uvicorn reload enabled
- Frontend: Vite HMR enabled

### Database Migrations
Currently using SQLModel's auto-migration. For production, consider using Alembic.

## Security Assumptions

⚠️ **Important for Production**:
1. Change `SECRET_KEY` in `backend/core/security.py`
2. Use environment variables for sensitive data
3. Enable HTTPS
4. Implement rate limiting
5. Add CORS restrictions for known domains
6. Use a production-grade database backup strategy

## License

This project is part of the Full-Stack SDE take-home assignment.

## Support

For issues or questions, please check the troubleshooting section or review the application logs:
```bash
docker-compose logs -f backend
docker-compose logs -f frontend
docker-compose logs -f db
```