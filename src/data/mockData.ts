import { Course, Department, User, Quiz, Lesson, StudentProgress, Notification, ActivityItem } from '@/types';

export const departments: Department[] = [
  { id: '1', name: 'Computer Science & Engineering', shortName: 'CSE', studentCount: 82, teacherCount: 7, courseCount: 8 },
  { id: '2', name: 'AI & Data Science', shortName: 'AI&DS', studentCount: 68, teacherCount: 5, courseCount: 6 },
  { id: '3', name: 'Information Technology', shortName: 'IT', studentCount: 74, teacherCount: 6, courseCount: 7 },
  { id: '4', name: 'Electronics & Communication', shortName: 'ECE', studentCount: 90, teacherCount: 6, courseCount: 5 },
  { id: '5', name: 'Electrical & Electronics', shortName: 'EEE', studentCount: 67, teacherCount: 4, courseCount: 4 },
  { id: '6', name: 'Mechanical Engineering', shortName: 'MECH', studentCount: 78, teacherCount: 5, courseCount: 5 },
  { id: '7', name: 'Civil Engineering', shortName: 'CIVIL', studentCount: 71, teacherCount: 4, courseCount: 4 },
];

export const courses: Course[] = [
  { id: '1', title: 'Data Structures & Algorithms', description: 'Master fundamental data structures and algorithmic techniques for efficient problem solving.', instructor: 'Dr. Priya Sharma', department: 'CSE', thumbnail: '', progress: 72, totalLessons: 7, completedLessons: 5, enrolledStudents: 48, rating: 4.8, category: 'Core' },
  { id: '2', title: 'Operating Systems', description: 'Understand process management, memory management, file systems, and OS architecture.', instructor: 'Prof. Rajesh Kumar', department: 'CSE', thumbnail: '', progress: 45, totalLessons: 7, completedLessons: 3, enrolledStudents: 42, rating: 4.6, category: 'Core' },
  { id: '3', title: 'Computer Networks', description: 'Learn networking protocols, architectures, and network security fundamentals.', instructor: 'Dr. Anitha Raj', department: 'IT', thumbnail: '', progress: 88, totalLessons: 7, completedLessons: 6, enrolledStudents: 39, rating: 4.7, category: 'Core' },
  { id: '4', title: 'Database Management Systems', description: 'Relational databases, SQL, normalization, and transaction management.', instructor: 'Prof. Karthik S', department: 'CSE', thumbnail: '', progress: 30, totalLessons: 7, completedLessons: 2, enrolledStudents: 52, rating: 4.5, category: 'Core' },
  { id: '5', title: 'Machine Learning', description: 'Supervised, unsupervised learning, neural networks, and ML pipelines.', instructor: 'Dr. Meena Lakshmi', department: 'AI&DS', thumbnail: '', progress: 60, totalLessons: 7, completedLessons: 4, enrolledStudents: 55, rating: 4.9, category: 'Elective' },
  { id: '6', title: 'Deep Learning', description: 'CNNs, RNNs, transformers, GANs, and advanced deep learning architectures.', instructor: 'Dr. Suresh Babu', department: 'AI&DS', thumbnail: '', progress: 15, totalLessons: 7, completedLessons: 1, enrolledStudents: 34, rating: 4.7, category: 'Elective' },
  { id: '7', title: 'Artificial Intelligence', description: 'Search algorithms, knowledge representation, NLP, and intelligent agents.', instructor: 'Prof. Divya N', department: 'AI&DS', thumbnail: '', progress: 50, totalLessons: 7, completedLessons: 3, enrolledStudents: 46, rating: 4.6, category: 'Core' },
  { id: '8', title: 'Software Engineering', description: 'SDLC models, agile methodologies, testing, and project management.', instructor: 'Dr. Ramesh V', department: 'IT', thumbnail: '', progress: 92, totalLessons: 7, completedLessons: 6, enrolledStudents: 37, rating: 4.4, category: 'Core' },
];

export const students: User[] = [
  { id: 's1', name: 'Arun Kumar', email: 'arun@vidya.ai', role: 'student', department: 'CSE', registerNumber: 'CSE2021001', year: 3 },
  { id: 's2', name: 'Divya Lakshmi', email: 'divya@vidya.ai', role: 'student', department: 'AI&DS', registerNumber: 'AIDS2021015', year: 3 },
  { id: 's3', name: 'Karthik Raja', email: 'karthik@vidya.ai', role: 'student', department: 'IT', registerNumber: 'IT2022008', year: 2 },
  { id: 's4', name: 'Preethi M', email: 'preethi@vidya.ai', role: 'student', department: 'ECE', registerNumber: 'ECE2021022', year: 3 },
  { id: 's5', name: 'Rahul Nair', email: 'rahul@vidya.ai', role: 'student', department: 'CSE', registerNumber: 'CSE2022011', year: 2 },
  { id: 's6', name: 'Sneha Reddy', email: 'sneha@vidya.ai', role: 'student', department: 'EEE', registerNumber: 'EEE2021007', year: 3 },
  { id: 's7', name: 'Vijay Prakash', email: 'vijay@vidya.ai', role: 'student', department: 'MECH', registerNumber: 'MECH2022003', year: 2 },
  { id: 's8', name: 'Lakshmi Priya', email: 'lakshmi@vidya.ai', role: 'student', department: 'CIVIL', registerNumber: 'CIVIL2021019', year: 3 },
];

export const teachers: User[] = [
  { id: 't1', name: 'Dr. Priya Sharma', email: 'priya.sharma@vidya.ai', role: 'teacher', department: 'CSE' },
  { id: 't2', name: 'Prof. Rajesh Kumar', email: 'rajesh.kumar@vidya.ai', role: 'teacher', department: 'CSE' },
  { id: 't3', name: 'Dr. Anitha Raj', email: 'anitha.raj@vidya.ai', role: 'teacher', department: 'IT' },
  { id: 't4', name: 'Prof. Karthik S', email: 'karthik.s@vidya.ai', role: 'teacher', department: 'CSE' },
  { id: 't5', name: 'Dr. Meena Lakshmi', email: 'meena@vidya.ai', role: 'teacher', department: 'AI&DS' },
  { id: 't6', name: 'Dr. Suresh Babu', email: 'suresh@vidya.ai', role: 'teacher', department: 'AI&DS' },
];

export const quizzes: Quiz[] = [
  { id: 'q1', title: 'DSA - Arrays & Linked Lists', courseId: '1', totalQuestions: 20, score: 17, maxScore: 20, completedAt: '2026-03-05' },
  { id: 'q2', title: 'OS - Process Scheduling', courseId: '2', totalQuestions: 15, score: 12, maxScore: 15, completedAt: '2026-03-03' },
  { id: 'q3', title: 'CN - TCP/IP Model', courseId: '3', totalQuestions: 20, score: 18, maxScore: 20, completedAt: '2026-03-01' },
  { id: 'q4', title: 'DBMS - Normalization', courseId: '4', totalQuestions: 15, score: 10, maxScore: 15 },
  { id: 'q5', title: 'ML - Linear Regression', courseId: '5', totalQuestions: 20, score: 16, maxScore: 20, completedAt: '2026-02-28' },
];

// ===== UNIQUE LESSONS PER COURSE with different YouTube videos =====

export const allLessons: Record<string, Lesson[]> = {
  '1': [ // DSA
    { id: 'l1-1', courseId: '1', title: 'Introduction to Arrays', duration: '45 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/QJNwK2uJyGs' },
    { id: 'l1-2', courseId: '1', title: 'Linked Lists Basics', duration: '50 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/njTh_OwMljA' },
    { id: 'l1-3', courseId: '1', title: 'Stacks & Queues', duration: '40 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/wjI1WNcIntg' },
    { id: 'l1-4', courseId: '1', title: 'Trees & Binary Trees', duration: '55 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/oSWTXtMglKE' },
    { id: 'l1-5', courseId: '1', title: 'Graph Algorithms (BFS & DFS)', duration: '60 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/tWVWeAqZ0WU' },
    { id: 'l1-6', courseId: '1', title: 'Sorting Algorithms Explained', duration: '45 min', completed: false, type: 'reading', videoUrl: '' },
    { id: 'l1-7', courseId: '1', title: 'DSA Practice Quiz', duration: '30 min', completed: false, type: 'quiz', videoUrl: '' },
  ],
  '2': [ // Operating Systems
    { id: 'l2-1', courseId: '2', title: 'Introduction to Operating Systems', duration: '40 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/vBURTt97EkA' },
    { id: 'l2-2', courseId: '2', title: 'Process Management & Scheduling', duration: '50 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/2h3eWaPx8SA' },
    { id: 'l2-3', courseId: '2', title: 'Threads & Concurrency', duration: '45 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/LOfGJcVnvAk' },
    { id: 'l2-4', courseId: '2', title: 'Memory Management & Paging', duration: '55 min', completed: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/p9yZNLeOj4s' },
    { id: 'l2-5', courseId: '2', title: 'File Systems Deep Dive', duration: '50 min', completed: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/KN8YgJnShPM' },
    { id: 'l2-6', courseId: '2', title: 'Deadlock Detection & Prevention', duration: '40 min', completed: false, type: 'reading', videoUrl: '' },
    { id: 'l2-7', courseId: '2', title: 'OS Concepts Quiz', duration: '30 min', completed: false, type: 'quiz', videoUrl: '' },
  ],
  '3': [ // Computer Networks
    { id: 'l3-1', courseId: '3', title: 'OSI Model & TCP/IP Stack', duration: '45 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/vv4y_uOneC0' },
    { id: 'l3-2', courseId: '3', title: 'IP Addressing & Subnetting', duration: '50 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/s_Ntt6eTn94' },
    { id: 'l3-3', courseId: '3', title: 'TCP vs UDP Protocols', duration: '40 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/uwoD5YsGACg' },
    { id: 'l3-4', courseId: '3', title: 'DNS & HTTP Explained', duration: '45 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/mpQZVYPuDGU' },
    { id: 'l3-5', courseId: '3', title: 'Network Security Basics', duration: '50 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/sdpxddDzXfE' },
    { id: 'l3-6', courseId: '3', title: 'Routing & Switching', duration: '45 min', completed: true, type: 'reading', videoUrl: '' },
    { id: 'l3-7', courseId: '3', title: 'Networking Quiz', duration: '30 min', completed: false, type: 'quiz', videoUrl: '' },
  ],
  '4': [ // DBMS
    { id: 'l4-1', courseId: '4', title: 'Introduction to Databases', duration: '40 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/HXV3zeQKqGY' },
    { id: 'l4-2', courseId: '4', title: 'SQL Fundamentals', duration: '55 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/7S_tz1z_5bA' },
    { id: 'l4-3', courseId: '4', title: 'Normalization (1NF to BCNF)', duration: '50 min', completed: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/UrYLYV7WSHM' },
    { id: 'l4-4', courseId: '4', title: 'ER Diagrams & Schema Design', duration: '45 min', completed: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/QpdhBUYk7Kk' },
    { id: 'l4-5', courseId: '4', title: 'Transactions & ACID Properties', duration: '50 min', completed: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/pomxJOFVcQs' },
    { id: 'l4-6', courseId: '4', title: 'Indexing & Query Optimization', duration: '45 min', completed: false, type: 'reading', videoUrl: '' },
    { id: 'l4-7', courseId: '4', title: 'DBMS Concepts Quiz', duration: '30 min', completed: false, type: 'quiz', videoUrl: '' },
  ],
  '5': [ // Machine Learning
    { id: 'l5-1', courseId: '5', title: 'What is Machine Learning?', duration: '40 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/ukzFI9rgwfU' },
    { id: 'l5-2', courseId: '5', title: 'Linear & Logistic Regression', duration: '55 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/7ArmBVF2dCs' },
    { id: 'l5-3', courseId: '5', title: 'Decision Trees & Random Forests', duration: '50 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/7VeUPuFGJHk' },
    { id: 'l5-4', courseId: '5', title: 'K-Means Clustering', duration: '45 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/4b5d3muPQmA' },
    { id: 'l5-5', courseId: '5', title: 'Neural Networks Introduction', duration: '60 min', completed: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/aircAruvnKk' },
    { id: 'l5-6', courseId: '5', title: 'Model Evaluation Metrics', duration: '40 min', completed: false, type: 'reading', videoUrl: '' },
    { id: 'l5-7', courseId: '5', title: 'ML Fundamentals Quiz', duration: '30 min', completed: false, type: 'quiz', videoUrl: '' },
  ],
  '6': [ // Deep Learning
    { id: 'l6-1', courseId: '6', title: 'Deep Learning Overview', duration: '45 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/6M5VXKLf4D4' },
    { id: 'l6-2', courseId: '6', title: 'Convolutional Neural Networks (CNNs)', duration: '55 min', completed: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/YRhxdVk_sIs' },
    { id: 'l6-3', courseId: '6', title: 'Recurrent Neural Networks (RNNs)', duration: '50 min', completed: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/AsNTP8Kwu80' },
    { id: 'l6-4', courseId: '6', title: 'Transformers & Attention Mechanism', duration: '60 min', completed: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/SZorAJ4I-sA' },
    { id: 'l6-5', courseId: '6', title: 'GANs - Generative Models', duration: '50 min', completed: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/8L11aMN5KY8' },
    { id: 'l6-6', courseId: '6', title: 'Transfer Learning Guide', duration: '40 min', completed: false, type: 'reading', videoUrl: '' },
    { id: 'l6-7', courseId: '6', title: 'Deep Learning Quiz', duration: '30 min', completed: false, type: 'quiz', videoUrl: '' },
  ],
  '7': [ // Artificial Intelligence
    { id: 'l7-1', courseId: '7', title: 'What is Artificial Intelligence?', duration: '40 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/ad79nYk2keg' },
    { id: 'l7-2', courseId: '7', title: 'Search Algorithms (A*, BFS, DFS)', duration: '55 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/6TsL96NAZCo' },
    { id: 'l7-3', courseId: '7', title: 'Knowledge Representation', duration: '45 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/LqVVJMjHjjA' },
    { id: 'l7-4', courseId: '7', title: 'Natural Language Processing (NLP)', duration: '50 min', completed: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/fOvTtapxa9c' },
    { id: 'l7-5', courseId: '7', title: 'Expert Systems & Fuzzy Logic', duration: '45 min', completed: false, type: 'video', videoUrl: 'https://www.youtube.com/embed/HzGAYvMy8WM' },
    { id: 'l7-6', courseId: '7', title: 'Intelligent Agents Overview', duration: '40 min', completed: false, type: 'reading', videoUrl: '' },
    { id: 'l7-7', courseId: '7', title: 'AI Concepts Quiz', duration: '30 min', completed: false, type: 'quiz', videoUrl: '' },
  ],
  '8': [ // Software Engineering
    { id: 'l8-1', courseId: '8', title: 'SDLC Models (Waterfall, Agile, Spiral)', duration: '40 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/Fi3_BjVzpqk' },
    { id: 'l8-2', courseId: '8', title: 'Requirements Engineering', duration: '45 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/VGEiHRuSMnY' },
    { id: 'l8-3', courseId: '8', title: 'UML Diagrams & Design Patterns', duration: '50 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/WnMQ8HlmeXc' },
    { id: 'l8-4', courseId: '8', title: 'Software Testing Strategies', duration: '45 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/u6QfIXgjwGQ' },
    { id: 'l8-5', courseId: '8', title: 'Agile & Scrum Framework', duration: '50 min', completed: true, type: 'video', videoUrl: 'https://www.youtube.com/embed/9TycLR0TqFA' },
    { id: 'l8-6', courseId: '8', title: 'DevOps & CI/CD Basics', duration: '45 min', completed: true, type: 'reading', videoUrl: '' },
    { id: 'l8-7', courseId: '8', title: 'SE Concepts Quiz', duration: '30 min', completed: false, type: 'quiz', videoUrl: '' },
  ],
};

// Default export for backward compatibility (DSA course)
export const lessons: Lesson[] = allLessons['1'];

// Helper to get lessons for a specific course
export function getLessonsForCourse(courseId: string): Lesson[] {
  return allLessons[courseId] || allLessons['1'];
}

export const studentProgress: StudentProgress[] = [
  { studentId: 's1', studentName: 'Arun Kumar', courseId: '1', progress: 72, quizAverage: 85, lastActive: '2 hours ago' },
  { studentId: 's2', studentName: 'Divya Lakshmi', courseId: '5', progress: 88, quizAverage: 92, lastActive: '1 hour ago' },
  { studentId: 's3', studentName: 'Karthik Raja', courseId: '3', progress: 45, quizAverage: 68, lastActive: '5 hours ago' },
  { studentId: 's4', studentName: 'Preethi M', courseId: '1', progress: 60, quizAverage: 75, lastActive: '3 hours ago' },
  { studentId: 's5', studentName: 'Rahul Nair', courseId: '2', progress: 30, quizAverage: 55, lastActive: '1 day ago' },
  { studentId: 's6', studentName: 'Sneha Reddy', courseId: '7', progress: 95, quizAverage: 90, lastActive: '30 min ago' },
];

export const notifications: Notification[] = [
  { id: 'n1', title: 'New Quiz Available', message: 'DSA - Trees quiz is now live', time: '10 min ago', read: false, type: 'info' },
  { id: 'n2', title: 'Assignment Graded', message: 'Your OS assignment scored 85/100', time: '1 hour ago', read: false, type: 'success' },
  { id: 'n3', title: 'Deadline Approaching', message: 'DBMS project due in 2 days', time: '3 hours ago', read: true, type: 'warning' },
  { id: 'n4', title: 'Course Updated', message: 'New lesson added to Machine Learning', time: '5 hours ago', read: true, type: 'info' },
];

export const activities: ActivityItem[] = [
  { id: 'a1', action: 'Completed Lesson', detail: 'Stacks & Queues - DSA', time: '2 hours ago', icon: 'check' },
  { id: 'a2', action: 'Quiz Submitted', detail: 'TCP/IP Model - Score: 90%', time: '5 hours ago', icon: 'file' },
  { id: 'a3', action: 'Started Course', detail: 'Deep Learning', time: '1 day ago', icon: 'play' },
  { id: 'a4', action: 'Achievement Unlocked', detail: '7 Day Study Streak!', time: '1 day ago', icon: 'trophy' },
  { id: 'a5', action: 'Completed Lesson', detail: 'Process Scheduling - OS', time: '2 days ago', icon: 'check' },
];

export const performanceData = [
  { month: 'Sep', score: 72, engagement: 65 },
  { month: 'Oct', score: 78, engagement: 70 },
  { month: 'Nov', score: 74, engagement: 68 },
  { month: 'Dec', score: 82, engagement: 75 },
  { month: 'Jan', score: 85, engagement: 80 },
  { month: 'Feb', score: 88, engagement: 85 },
  { month: 'Mar', score: 91, engagement: 88 },
];

export const quizDistribution = [
  { range: '0-20', count: 2 },
  { range: '21-40', count: 5 },
  { range: '41-60', count: 12 },
  { range: '61-80', count: 28 },
  { range: '81-100', count: 18 },
];

export const courseCompletionData = [
  { name: 'DSA', completion: 72 },
  { name: 'OS', completion: 45 },
  { name: 'CN', completion: 88 },
  { name: 'DBMS', completion: 30 },
  { name: 'ML', completion: 60 },
  { name: 'DL', completion: 15 },
  { name: 'AI', completion: 50 },
  { name: 'SE', completion: 92 },
];

export const leaderboard = [
  { rank: 1, name: 'Sneha Reddy', score: 960, streak: 14 },
  { rank: 2, name: 'Divya Lakshmi', score: 920, streak: 12 },
  { rank: 3, name: 'Arun Kumar', score: 880, streak: 7 },
  { rank: 4, name: 'Preethi M', score: 840, streak: 5 },
  { rank: 5, name: 'Karthik Raja', score: 780, streak: 3 },
];

export const weakTopics = [
  { topic: 'Graph Algorithms', confidence: 35, suggestion: 'Practice BFS/DFS problems' },
  { topic: 'Dynamic Programming', confidence: 42, suggestion: 'Review memoization patterns' },
  { topic: 'Normalization (DBMS)', confidence: 50, suggestion: 'Revise 3NF and BCNF' },
];

export const currentUser: User = {
  id: 's1',
  name: 'Arun Kumar',
  email: 'arun@vidya.ai',
  role: 'student',
  department: 'CSE',
  registerNumber: 'CSE2021001',
  year: 3,
};
