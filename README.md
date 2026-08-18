# FocusForge Productivity

FocusForge is a lightweight productivity application designed to help users manage their daily tasks and turn completed work into visible progress.

---

## Features

### Task Management
- Add new tasks
- View a list of existing tasks
- Mark tasks as completed

### Progress Tracker
The dashboard sidebar shows the percentage of tasks completed, the completed-task count, and the next incomplete task to focus on. The tracker updates immediately when tasks are added or completed.

---

## Tech Stack

- **Frontend:** React (Vite)
- **Backend:** Node.js with Express
- **Database:** PostgreSQL with Prisma ORM

---

## Getting Started

### Prerequisites

Before running the project, ensure the following tools are installed:

- Node.js (v16 or higher)
- PostgreSQL running locally

---

### 1. Clone the Repository

```bash
git clone <repo-url>
cd focusforge-productivity
```

### 2. Backend Setup

Navigate to the backend directory and install dependencies.

```bash
cd server
npm install
```

Create a `.env` file by copying `.env.example` and update the `DATABASE_URL` with your PostgreSQL credentials.

Run database migrations.

```bash
npx prisma migrate dev --name init
```

Start the backend server.

```bash
npm run dev
```

### 3. Frontend Setup

Open a new terminal and navigate to the frontend directory.

```bash
cd client
npm install
npm run dev
```

The application should now be running locally.

---

## Project Goal

FocusForge is designed to help users stay organized and productive by managing their daily tasks. The dashboard supports this goal by turning task completion into actionable feedback instead of displaying unrelated motivational quotes.

---

## Product Improvement

The original Motivation Mode displayed a random hardcoded quote and refreshed it every five seconds. It did not use task context or help users choose their next action. This challenge replaces it with a task-aware Progress Tracker that shows completion progress and surfaces the next incomplete task.

The design and implementation reasoning are documented in [`Changes.md`](./Changes.md).

---

## Verification

From the `client` directory, run:

```bash
npm run build
```

The command should complete successfully and produce the Vite production bundle.
