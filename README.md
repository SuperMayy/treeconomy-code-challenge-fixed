<!-- @format -->

# Treeconomy Code Review Challenge

Welcome to the Treeconomy coding challenge! Your mission is to act as a senior engineer and perform a code review on a broken Reforestation Project Dashboard. This application is designed to display key metrics about our global reforestation efforts, but several critical bugs are preventing it from running correctly. AS NOTE: Do not fix the code as this challenge is aimed to be a review of this code and is intentionally broken. We expect inline comments for bugs and also a summary document of those bugs identified.

This project is a monorepo containing:

- A `frontend` application built with **Next.js (React)**.
- A `backend` API built with Python and Flask.

---

## Your Mission: Perform a Code Review

Instead of fixing the code, your task is to identify the bugs and document them clearly. This tests your ability to analyze code, identify issues, and communicate them effectively to other developers.

Your review should have two parts:

1.  **Inline Comments:** In the relevant files, add code comments directly above the lines with errors. Each comment should explain what the bug is and suggest a fix.

2.  **Summary Document:** Create a new file named `CODE_REVIEW.md` in the root of the project. This document should summarize your findings for the team. For each bug, describe the issue, its impact, and your recommended solution.

---

## How to Run the Application

You'll need to run the backend server and the frontend development server in separate terminal windows to observe the buggy behavior.

### 1. Run the Backend

First, navigate to the backend directory and start the server.

```bash
# Navigate to the backend directory
cd backend

# Install dependencies
pip install -r requirements.txt

# Run the Flask server
python app.py
```

The backend server will start on `http://127.0.0.1:5000`.

### 2. Run the Frontend (Next.js)

```bash
# Navigate to the frontend directory
cd frontend

# Install dependencies
npm install

# Run the development server
npm run dev
```

The frontend will be available at `http://localhost:3000`.

---

## Issues to Investigate

The application is completely broken. Use your browser's developer tools and your terminal to diagnose the issues. You should investigate the following symptoms:

1.  **Frontend Fails to Render:** The Next.js application crashes immediately upon loading in the browser. Investigate why the main page component fails to render.

2.  **Backend API Call Crashes:** Once you hypothetically fix the first issue, you'll notice the project data still doesn't load. The backend server crashes when the frontend makes a request to the `/api/projects` endpoint. Examine the Flask server's terminal output to find the runtime error. There is also a logical error in its carbon calculation that needs to be reported. The accepted average is that a mature tree sequesters about **22 kg** of CO₂ per year, and the final value should be in **tonnes** (1 tonne = 1000 kg).

3.  **Incorrect Data Displayed:** After hypothetically fixing the backend, the project cards will render, but the "tonnes of CO₂ captured/year" value will be incorrect. Investigate the frontend component responsible for displaying project data to see why it's not accessing the correct property from the API response.

---

Good luck!
