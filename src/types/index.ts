export type UserRole = 'student' | 'teacher' | 'admin';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
  department?: string;
  registerNumber?: string;
  year?: number;
}

export interface Course {
  id: string;
  title: string;
  description: string;
  instructor: string;
  department: string;
  thumbnail: string;
  progress?: number;
  totalLessons: number;
  completedLessons?: number;
  enrolledStudents: number;
  rating: number;
  category: string;
}

export interface Lesson {
  id: string;
  courseId: string;
  title: string;
  duration: string;
  completed: boolean;
  type: 'video' | 'reading' | 'quiz';
  videoUrl?: string;
}

export interface Quiz {
  id: string;
  title: string;
  courseId: string;
  totalQuestions: number;
  score?: number;
  maxScore: number;
  completedAt?: string;
}

export interface StudentProgress {
  studentId: string;
  studentName: string;
  courseId: string;
  progress: number;
  quizAverage: number;
  lastActive: string;
}

export interface Department {
  id: string;
  name: string;
  shortName: string;
  studentCount: number;
  teacherCount: number;
  courseCount: number;
}

export interface Notification {
  id: string;
  title: string;
  message: string;
  time: string;
  read: boolean;
  type: 'info' | 'success' | 'warning';
}

export interface ActivityItem {
  id: string;
  action: string;
  detail: string;
  time: string;
  icon: string;
}
