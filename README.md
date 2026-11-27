AI Interview Preparation Bot
InterV is an AI-powered interview preparation platform that helps students and job seekers prepare for technical and HR interviews. It provides mock interviews, AI-generated questions, answer evaluation, resume analysis, project viva preparation, and career guidance.
Features
- AI Mock Interview: Generate technical interview questions based on job role, difficulty, and company.
- Interview Evaluation: Get feedback and scores for technical knowledge, communication, confidence, and problem-solving.
- Answer Explanation: View a model answer, key concepts, common mistakes, and improvement tips for an interview question.
- Resume Analyzer: Upload a PDF or DOCX resume and analyse it against a target job role, skills, or job description.
- Project Viva Preparation: Generate viva questions from a project name and description.
- Career Roadmap: Generate a learning roadmap based on a desired career role.
- HR Round Practice: Submit an HR interview answer and receive AI-based evaluation.
Technology Stack
Frontend
- React
- Vite
- React Router
- Axios
- Framer Motion
- Lucide React
Backend
- Node.js
- Express.js
- Google Gemini API (@google/genai)
- Multer (file uploads)
- pdf-parse (PDF text extraction)
- Mammoth (DOCX text extraction)
Project Structure
InterV-main/
├── backend/
│   ├── middleware/       # File upload middleware
│   ├── models/           # Data models
│   ├── routes/           # Interview and preparation API routes
│   ├── services/         # Gemini AI integration and logic
│   ├── server.js         # Express server entry point
│   └── package.json
├── frontend/
│   ├── public/           # Static assets
│   ├── src/
│   │   ├── components/   # Reusable UI components
│   │   ├── pages/        # Application pages
│   │   ├── utils/        # API configuration and utilities
│   │   ├── App.jsx       # Application routes
│   │   └── main.jsx      # Frontend entry point
│   └── package.json
└── README.md
Prerequisites
Install the following before running the project:
- Node.js and npm
- A Google Gemini API key
Installation and Setup
1. Clone or extract the project
Open a terminal in the project folder.
2. Set up the backend
cd backend
npm install
Create a .env file inside the backend folder:
GEMINI_API_KEY=your_gemini_api_key
PORT=5000
Replace your_gemini_api_key with your own Gemini API key. Do not commit your .env file or share your API key publicly.

Start the backend:
npm run dev
The backend runs on http://localhost:5000 by default. You can check its status by opening http://localhost:5000/ in a browser.
3. Set up the frontend
Open a new terminal from the project root:
cd frontend
npm install
Create a .env file inside the frontend folder if you want to use your local backend:
VITE_API_BASE_URL=http://localhost:5000
Start the frontend:
npm run dev
Open the local URL printed by Vite in your browser (usually http://localhost:5173).
API Endpoints
The backend exposes the following main endpoints:
Method	Endpoint	Purpose
GET	/	Backend health check
GET	/test-ai	Test Gemini API connectivity
POST	/api/question	Generate interview questions
GET	/api/evaluate	Check the evaluation route
POST	/api/evaluate	Evaluate interview answers
POST	/api/mock-interview/explain	Generate an explanation and model answer
POST	/api/preparation/resume	Analyse an uploaded resume
POST	/api/preparation/viva	Generate project viva questions
POST	/api/preparation/roadmap	Generate a career roadmap
POST	/api/preparation/hr	Evaluate an HR answer
GET	/api/preparation/health	Check preparation API status


Resume Upload Notes
The resume analyzer accepts PDF and DOCX files. The backend currently limits uploaded files to 5 MB.
Important Notes
- The frontend API base URL can be configured using VITE_API_BASE_URL. If it is not set, the frontend uses the default URL configured in frontend/src/utils/apiConfig.js.
- The backend requires a valid GEMINI_API_KEY to use Gemini-powered features.
- AI responses may vary. Review generated suggestions and answers before relying on them.
- Keep API keys and environment files private.
Future Improvements
Possible future enhancements include user accounts, saved interview history, progress tracking, and additional interview practice modes.
License
No license is specified in this project repository. Add a license file if you intend to distribute the project under specific terms.
