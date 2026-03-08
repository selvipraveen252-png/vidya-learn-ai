import { create } from 'zustand';

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number; // index of correct option
}

export interface QuizData {
  id: string;
  title: string;
  courseId: string;
  courseName: string;
  createdBy: string;
  createdByName: string;
  questions: QuizQuestion[];
  timeLimit: number; // minutes
  status: 'draft' | 'published' | 'archived';
  createdAt: string;
}

export interface QuizAttempt {
  quizId: string;
  studentId: string;
  studentName: string;
  answers: number[];
  score: number;
  totalQuestions: number;
  completedAt: string;
}

// Simple in-memory store using event listeners for cross-component reactivity
let quizzes: QuizData[] = [
  {
    id: 'quiz1',
    title: 'DSA - Arrays & Linked Lists',
    courseId: '1',
    courseName: 'Data Structures & Algorithms',
    createdBy: 't1',
    createdByName: 'Dr. Priya Sharma',
    questions: [
      { id: 'q1_1', question: 'What is the time complexity of accessing an element in an array by index?', options: ['O(1)', 'O(n)', 'O(log n)', 'O(n²)'], correctAnswer: 0 },
      { id: 'q1_2', question: 'Which data structure uses LIFO principle?', options: ['Queue', 'Stack', 'Array', 'Linked List'], correctAnswer: 1 },
      { id: 'q1_3', question: 'What is the space complexity of a singly linked list with n elements?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'], correctAnswer: 2 },
      { id: 'q1_4', question: 'Which operation is O(1) in a doubly linked list if you have the node reference?', options: ['Search', 'Deletion', 'Sort', 'Reverse'], correctAnswer: 1 },
      { id: 'q1_5', question: 'What is the worst-case time for inserting at the beginning of an array?', options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'], correctAnswer: 2 },
    ],
    timeLimit: 15,
    status: 'published',
    createdAt: '2026-03-01',
  },
  {
    id: 'quiz2',
    title: 'OS - Process Scheduling',
    courseId: '2',
    courseName: 'Operating Systems',
    createdBy: 't2',
    createdByName: 'Prof. Rajesh Kumar',
    questions: [
      { id: 'q2_1', question: 'Which scheduling algorithm can cause starvation?', options: ['Round Robin', 'FCFS', 'SJF', 'None'], correctAnswer: 2 },
      { id: 'q2_2', question: 'What does FCFS stand for?', options: ['First Come First Served', 'Fast CPU First Served', 'First Call First Start', 'None'], correctAnswer: 0 },
      { id: 'q2_3', question: 'Round Robin uses which concept?', options: ['Priority', 'Time Quantum', 'Burst Time', 'Arrival Time'], correctAnswer: 1 },
    ],
    timeLimit: 10,
    status: 'published',
    createdAt: '2026-03-03',
  },
  {
    id: 'quiz3',
    title: 'ML - Linear Regression Basics',
    courseId: '5',
    courseName: 'Machine Learning',
    createdBy: 't5',
    createdByName: 'Dr. Meena Lakshmi',
    questions: [
      { id: 'q3_1', question: 'What is the goal of linear regression?', options: ['Classification', 'Clustering', 'Prediction of continuous values', 'Dimensionality reduction'], correctAnswer: 2 },
      { id: 'q3_2', question: 'Which loss function is commonly used in linear regression?', options: ['Cross Entropy', 'Mean Squared Error', 'Hinge Loss', 'Log Loss'], correctAnswer: 1 },
    ],
    timeLimit: 10,
    status: 'draft',
    createdAt: '2026-03-05',
  },
];

let attempts: QuizAttempt[] = [
  { quizId: 'quiz1', studentId: 's1', studentName: 'Arun Kumar', answers: [0, 1, 2, 1, 2], score: 5, totalQuestions: 5, completedAt: '2026-03-05' },
  { quizId: 'quiz2', studentId: 's1', studentName: 'Arun Kumar', answers: [2, 0, 1], score: 3, totalQuestions: 3, completedAt: '2026-03-03' },
];

let listeners: (() => void)[] = [];

function notify() {
  listeners.forEach(l => l());
}

export const quizStore = {
  subscribe(listener: () => void) {
    listeners.push(listener);
    return () => { listeners = listeners.filter(l => l !== listener); };
  },
  getQuizzes: () => [...quizzes],
  getAttempts: () => [...attempts],
  
  addQuiz(quiz: QuizData) {
    quizzes = [...quizzes, quiz];
    notify();
  },
  updateQuiz(id: string, updates: Partial<QuizData>) {
    quizzes = quizzes.map(q => q.id === id ? { ...q, ...updates } : q);
    notify();
  },
  deleteQuiz(id: string) {
    quizzes = quizzes.filter(q => q.id !== id);
    notify();
  },
  publishQuiz(id: string) {
    quizzes = quizzes.map(q => q.id === id ? { ...q, status: 'published' as const } : q);
    notify();
  },
  archiveQuiz(id: string) {
    quizzes = quizzes.map(q => q.id === id ? { ...q, status: 'archived' as const } : q);
    notify();
  },
  
  submitAttempt(attempt: QuizAttempt) {
    attempts = [...attempts, attempt];
    notify();
  },
  
  getQuizById(id: string) {
    return quizzes.find(q => q.id === id);
  },
  getAttemptsByStudent(studentId: string) {
    return attempts.filter(a => a.studentId === studentId);
  },
  getAttemptsByQuiz(quizId: string) {
    return attempts.filter(a => a.quizId === quizId);
  },
};
