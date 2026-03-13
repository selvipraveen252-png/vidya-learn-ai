# VidhyaAI - AI-Powered Learning Platform

<div align="center">

[![License: MIT](https://img.shields.io/badge/License-MIT-blue.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18.0-61dafb)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-5.0-646cff)](https://vitejs.dev/)

**An innovative AI-powered learning platform designed for engineering students with smart courses, adaptive learning paths, and personalized AI tutoring.**

[Features](#-features) • [Tech Stack](#-tech-stack) • [Getting Started](#-getting-started) • [Project Structure](#-project-structure) • [Contributing](#-contributing)

</div>

---

## 🎯 Overview

VidhyaAI is a comprehensive learning management system that leverages artificial intelligence to provide personalized education experiences. Built with modern web technologies, it offers students and educators a powerful platform for collaborative learning, skill development, and progress tracking.

## ✨ Features

### 📚 Smart Learning
- **Comprehensive Course Library** - Well-structured courses with multiple lessons
- **Interactive Lessons** - Rich multimedia lesson player with video support
- **Video Library** - Centralized video content management and streaming
- **Learning Paths** - Adaptive learning paths tailored to student goals and pace

### 🤖 AI-Powered Features
- **AI Chatbot Assistant** - 24/7 intelligent tutoring and Q&A support
- **AI Mock Interviews** - Real-time mock interview preparation with feedback
- **Concept Visualizer** - Visual diagrams and explanations using Mermaid.js
- **Smart Code Review** - AI-powered code analysis and optimization suggestions

### 📊 Analytics & Progress Tracking
- **Student Analytics Dashboard** - Real-time performance metrics and insights
- **Progress Tracking** - Detailed learning progress visualization
- **Performance Reports** - Comprehensive statistics and achievement tracking
- **Learning Analytics** - Track time spent, completion rates, and mastery levels

### ✅ Assessment Tools
- **Interactive Quizzes** - Multiple-choice and programming quizzes
- **Notes Management** - Create and organize study notes
- **Knowledge Testing** - Regular assessments to measure understanding
- **Quiz Analytics** - Performance analysis on assessment attempts

### 👥 Multiple User Roles
- **Student Dashboard** - Personalized learning interface
- **Teacher Dashboard** - Course management and student monitoring
- **Admin Dashboard** - Platform administration and user management
- **Role-Based Access Control** - Secure, permission-based system

### 🎮 Gamification & Portfolio
- **Games & Challenges** - Interactive learning games for engagement
- **Portfolio Building** - Showcase projects and achievements
- **Batch Management** - Organize students into cohorts and batches

## 🛠 Tech Stack

### Frontend
- **React 18** - Modern UI library
- **TypeScript** - Type-safe JavaScript
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **shadcn/ui** - High-quality React components
- **React Router** - Client-side routing
- **React Query (TanStack)** - Server state management
- **Mermaid.js** - Diagram and visualization rendering
- **React Markdown** - Markdown content rendering

### Backend & Database
- **Supabase** - PostgreSQL database with real-time capabilities
- **Supabase Auth** - Secure authentication and authorization
- **RESTful APIs** - Standardized API endpoints

### Development Tools
- **ESLint** - Code quality and consistency
- **Vitest** - Fast unit testing
- **PostCSS** - CSS processing
- **Node.js** - Runtime environment

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** v18+ ([Download](https://nodejs.org/))
- **npm** or **bun** package manager
- **Git** for version control
- A **Supabase account** (free tier available at [supabase.com](https://supabase.com))

## 🚀 Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/selvipraveen252-png/vidya-learn-ai.git
cd vidya-learn-ai
```

### 2. Install Dependencies

Using npm:
```bash
npm install
```

Or using bun (faster):
```bash
bun install
```

### 3. Set Up Environment Variables

Create a `.env.local` file in the root directory with your Supabase credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

**How to get these credentials:**
1. Go to [Supabase Dashboard](https://app.supabase.com)
2. Create a new project or select existing one
3. Go to **Settings** → **API**
4. Copy the **Project URL** and **anon (public) key**

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 5. Build for Production

```bash
npm run build
```

Optimized build files will be in the `dist/` directory.

## 📁 Project Structure

```
vidya-learn-ai/
├── src/
│   ├── pages/                 # Page components
│   │   ├── StudentDashboard.tsx
│   │   ├── TeacherDashboard.tsx
│   │   ├── AdminDashboard.tsx
│   │   ├── CoursesPage.tsx
│   │   ├── QuizTakePage.tsx
│   │   ├── AIInterviewPage.tsx
│   │   ├── ConceptVisualizerPage.tsx
│   │   └── ...more pages
│   ├── components/            # Reusable components
│   │   ├── AIChatbot.tsx
│   │   ├── AppSidebar.tsx
│   │   ├── CourseCard.tsx
│   │   ├── charts/
│   │   └── ui/               # shadcn/ui components
│   ├── hooks/                 # Custom React hooks
│   │   ├── useAuth.tsx
│   │   ├── useQuizStore.ts
│   │   └── use-toast.ts
│   ├── integrations/          # External service integrations
│   │   └── supabase/
│   ├── lib/                   # Utility functions
│   │   ├── utils.ts
│   │   └── streamChat.ts
│   ├── data/                  # Mock data and stores
│   │   ├── mockData.ts
│   │   └── quizStore.ts
│   ├── types/                 # TypeScript type definitions
│   │   └── index.ts
│   ├── App.tsx               # Main app component
│   └── main.tsx              # Entry point
├── public/                    # Static assets
├── supabase/                  # Supabase migrations and functions
├── package.json
├── tsconfig.json
├── tailwind.config.ts
├── vite.config.ts
└── README.md
```

## 🔧 Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint to check code quality |
| `npm run test` | Run tests with Vitest |
| `npm run test:watch` | Run tests in watch mode |

## 🗺 Application Routes

### Public Routes
- `/login` - User login
- `/register` - User registration

### Student Routes
- `/student-dashboard` - Student dashboard (protected)
- `/courses` - Browse courses
- `/courses/:id` - Course details
- `/courses/:courseId/lesson/:lessonId` - Lesson player
- `/quiz/:id` - Take quiz
- `/analytics` - View learning analytics
- `/notes` - Manage notes
- `/learning-path` - View learning paths
- `/ai-interview` - AI mock interview
- `/video-library` - Video content library
- `/portfolio` - Student portfolio
- `/concept-visualizer` - Concept visualization tool
- `/games` - Interactive learning games
- `/profile` - User profile

### Teacher Routes
- `/teacher-dashboard` - Teacher dashboard
- `/students` - Manage students
- `/batches` - Manage batches/cohorts

### Admin Routes
- `/admin-dashboard` - Administration dashboard
- `/teachers` - Manage teachers
- `/students` - Manage students
- `/courses` - Manage courses
- `/batches` - Manage batches

## 🔐 Authentication

The application uses **Supabase Authentication** with role-based access control (RBAC). All protected routes require authentication and appropriate user roles.

### User Roles
- **Student** - Access to learning features and personal dashboard
- **Teacher** - Access to teaching tools and student management
- **Admin** - Full platform access and administration

## 🤝 Contributing

Contributions are welcome! Here's how to get started:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style Guidelines
- Use TypeScript for type safety
- Follow the existing code structure and naming conventions
- Ensure all tests pass before submitting PR
- Add meaningful commit messages
- Comment complex logic for clarity

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🤝 Support

For support, open an issue on GitHub or contact the development team.

## 📚 Additional Resources

- [React Documentation](https://react.dev/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
- [Vite Guide](https://vitejs.dev/guide/)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Supabase Documentation](https://supabase.com/docs)

---

<div align="center">

**Made with ❤️ by the VidhyaAI Team**

[⬆ Back to Top](#vidhyaai---ai-powered-learning-platform)

</div>
- **shadcn/ui**
- **Tailwind CSS**
- **Supabase**
- **Lucide React** (Icons)
- **React Markdown**

## Deployment

You can deploy this project to platforms like Vercel, Netlify, or directly via Supabase.
