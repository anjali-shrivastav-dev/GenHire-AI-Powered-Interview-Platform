# GenHire - AI Powered Interview Platform

GenHire is an AI-powered interview platform that helps candidates practice interviews and generate interview feedback. It includes user authentication, interview flow management, resume/file upload support, and AI-generated interview assistance.

## Features

- User registration and login
- Protected dashboard and interview routes
- AI-powered interview experience
- Resume or document upload support
- Interview report generation
- Backend authentication using JWT
- MongoDB database integration
- React frontend with Vite
- Express.js backend API

## Tech Stack

### Frontend

- React
- Vite
- React Router
- Axios
- SCSS

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- bcryptjs
- Multer
- Google GenAI API

## Project Structure

```text
GenHire- AI Powered Interview Platform/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   └── services/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── src/
│   │   ├── features/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── package.json
│   └── .env.example
└── package.json
```

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- MongoDB database
- Google GenAI API key

## Installation

Clone the repository:

```bash
git clone https://github.com/anjali-shrivastav-dev/GenHire-AI-Powered-Interview-Platform.git
cd GenHire-AI-Powered-Interview-Platform
```

Install backend dependencies:

```bash
cd backend
npm install
```

Install frontend dependencies:

```bash
cd ../frontend
npm install
```

## Environment Variables

Create a `.env` file inside the `backend` folder:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_google_genai_api_key
TEST_AI_ON_STARTUP=false
```

Create a `.env` file inside the `frontend` folder:

```env
VITE_API_URL=http://localhost:3000
```

## Running the Project

Start the backend server:

```bash
cd backend
npm run dev
```

Start the frontend development server:

```bash
cd frontend
npm run dev
```

The frontend will usually run at:

```text
http://localhost:5173
```

The backend will run at:

```text
http://localhost:3000
```

## Scripts

### Backend

```bash
npm run dev
```

Runs the backend server using nodemon.

### Frontend

```bash
npm run dev
```

Runs the frontend development server.

```bash
npm run build
```

Builds the frontend for production.

```bash
npm run lint
```

Runs ESLint checks.

## Author

**Anjali Shrivastav**

GitHub: [anjali-shrivastav-dev](https://github.com/anjali-shrivastav-dev)

## License

This project is licensed under the ISC License.
