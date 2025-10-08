# Expert Discovery Platform

A smart platform that helps users find relevant experts using AI insights

## Features

- Search for experts by topic or skill
- AI-generated insights for each expert

## Tech Stack

- **Frontend**: React.js with styled-components
- **Backend**: FastAPI (Python)
- **AI**: Groq API for generating insights


## Prerequisites

- Node.js
- Python

- Groq API key (Ai insights)

## Getting Started

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment and activate it:
   ```bash
   python -m venv zero
   .zero\Scripts\activate
   ```

3. Install the required packages:
   ```bash
   pip install -r requirements.txt
   ```

4. Set up your environment variables:
   - Copy `.env.example` to `.env`
   - Add your Groq API key to the `.env` file

5. Run the backend server:
   ```bash
   uvicorn main:app --reload
   ```
   The backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install the required packages:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm start
   ```
   The frontend will be available at `http://localhost:3000`

## Usage

1. Open the application in your browser
2. Enter a topic or skill in the search box (like -"Career Coach", "yoga", "music")
3. Click "Find Experts"
4. Browse through the list of experts and their AI-generated insights

## API Endpoints

- `POST /experts` - Search for experts by topic
  - Request body: `{ "topic": "Career Coach" }`
  - Response: List of matching experts with AI insights

## Environment Variables

### Backend (`.env`)

- `GROQ_API_KEY`: Your Groq API key
- `PORT`: Port (backend server) (default: 8000)
- `HOST`: Host (backend server) (default: 0.0.0.0)
- `FRONTEND_URL`: URL (frontend for CORS) (default: http://localhost:3000)
