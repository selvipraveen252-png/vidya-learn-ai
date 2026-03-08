import { Course, Department, User, Quiz, Lesson, StudentProgress, Notification, ActivityItem } from '@/types';

export const departments: Department[] = [
  { id: '1', name: 'Computer Science & Engineering', shortName: 'CSE', studentCount: 240, teacherCount: 18, courseCount: 32 },
  { id: '2', name: 'AI & Data Science', shortName: 'AI&DS', studentCount: 180, teacherCount: 14, courseCount: 24 },
  { id: '3', name: 'Information Technology', shortName: 'IT', studentCount: 200, teacherCount: 16, courseCount: 28 },
  { id: '4', name: 'Electronics & Communication', shortName: 'ECE', studentCount: 220, teacherCount: 15, courseCount: 26 },
  { id: '5', name: 'Electrical & Electronics', shortName: 'EEE', studentCount: 160, teacherCount: 12, courseCount: 20 },
  { id: '6', name: 'Mechanical Engineering', shortName: 'MECH', studentCount: 190, teacherCount: 14, courseCount: 22 },
  { id: '7', name: 'Civil Engineering', shortName: 'CIVIL', studentCount: 150, teacherCount: 11, courseCount: 18 },
];

export const courses: Course[] = [
  { id: '1', title: 'Data Structures & Algorithms', description: 'Master fundamental data structures and algorithmic techniques for efficient problem solving.', instructor: 'Dr. Priya Sharma', department: 'CSE', thumbnail: '', progress: 72, totalLessons: 24, completedLessons: 17, enrolledStudents: 156, rating: 4.8, category: 'Core' },
  { id: '2', title: 'Operating Systems', description: 'Understand process management, memory management, file systems, and OS architecture.', instructor: 'Prof. Rajesh Kumar', department: 'CSE', thumbnail: '', progress: 45, totalLessons: 20, completedLessons: 9, enrolledStudents: 142, rating: 4.6, category: 'Core' },
  { id: '3', title: 'Computer Networks', description: 'Learn networking protocols, architectures, and network security fundamentals.', instructor: 'Dr. Anitha Raj', department: 'IT', thumbnail: '', progress: 88, totalLessons: 18, completedLessons: 16, enrolledStudents: 138, rating: 4.7, category: 'Core' },
  { id: '4', title: 'Database Management Systems', description: 'Relational databases, SQL, normalization, and transaction management.', instructor: 'Prof. Karthik S', department: 'CSE', thumbnail: '', progress: 30, totalLessons: 16, completedLessons: 5, enrolledStudents: 164, rating: 4.5, category: 'Core' },
  { id: '5', title: 'Machine Learning', description: 'Supervised, unsupervised learning, neural networks, and ML pipelines.', instructor: 'Dr. Meena Lakshmi', department: 'AI&DS', thumbnail: '', progress: 60, totalLessons: 22, completedLessons: 13, enrolledStudents: 198, rating: 4.9, category: 'Elective' },
  { id: '6', title: 'Deep Learning', description: 'CNNs, RNNs, transformers, GANs, and advanced deep learning architectures.', instructor: 'Dr. Suresh Babu', department: 'AI&DS', thumbnail: '', progress: 15, totalLessons: 20, completedLessons: 3, enrolledStudents: 120, rating: 4.7, category: 'Elective' },
  { id: '7', title: 'Artificial Intelligence', description: 'Search algorithms, knowledge representation, NLP, and intelligent agents.', instructor: 'Prof. Divya N', department: 'AI&DS', thumbnail: '', progress: 50, totalLessons: 18, completedLessons: 9, enrolledStudents: 175, rating: 4.6, category: 'Core' },
  { id: '8', title: 'Software Engineering', description: 'SDLC models, agile methodologies, testing, and project management.', instructor: 'Dr. Ramesh V', department: 'IT', thumbnail: '', progress: 92, totalLessons: 14, completedLessons: 13, enrolledStudents: 130, rating: 4.4, category: 'Core' },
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

export const lessons: Lesson[] = [
  { id: 'l1', courseId: '1', title: 'Introduction to Arrays', duration: '45 min', completed: true, type: 'video' },
  { id: 'l2', courseId: '1', title: 'Linked Lists Basics', duration: '50 min', completed: true, type: 'video' },
  { id: 'l3', courseId: '1', title: 'Stacks & Queues', duration: '40 min', completed: true, type: 'video' },
  { id: 'l4', courseId: '1', title: 'Trees & Binary Trees', duration: '55 min', completed: false, type: 'video' },
  { id: 'l5', courseId: '1', title: 'Graph Algorithms', duration: '60 min', completed: false, type: 'video' },
  { id: 'l6', courseId: '1', title: 'Sorting Algorithms', duration: '45 min', completed: false, type: 'reading' },
  { id: 'l7', courseId: '1', title: 'DSA Practice Quiz', duration: '30 min', completed: false, type: 'quiz' },
];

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
