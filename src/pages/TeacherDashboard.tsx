import { useState } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { StatCard } from '@/components/StatCard';
import { courses as allCourses, studentProgress, students } from '@/data/mockData';
import { quizStore, QuizData, QuizQuestion } from '@/data/quizStore';
import { useQuizzes } from '@/hooks/useQuizStore';
import { PerformanceTrendChart, QuizDistributionChart, EngagementPieChart } from '@/components/charts/AnalyticsCharts';
import { Users, BookOpen, BarChart3, AlertTriangle, Plus, Upload, ClipboardList, Trash2, Pencil, Eye, CheckCircle, Archive } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { Course } from '@/types';

export default function TeacherDashboard() {
  const quizzes = useQuizzes();
  const weakStudents = studentProgress.filter(s => s.quizAverage < 60);
  
  // Course state
  const [coursesList, setCoursesList] = useState<Course[]>(allCourses);
  const [courseModal, setCourseModal] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [courseForm, setCourseForm] = useState({ title: '', description: '', department: 'CSE', category: 'Core', totalLessons: '10' });

  // Quiz builder state
  const [quizModal, setQuizModal] = useState(false);
  const [editingQuiz, setEditingQuiz] = useState<QuizData | null>(null);
  const [quizForm, setQuizForm] = useState({ title: '', courseId: '', timeLimit: '15' });
  const [questions, setQuestions] = useState<QuizQuestion[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState({ question: '', options: ['', '', '', ''], correctAnswer: 0 });

  // Quiz results modal
  const [resultsModal, setResultsModal] = useState(false);
  const [selectedQuiz, setSelectedQuiz] = useState<QuizData | null>(null);

  // --- Course CRUD ---
  const openAddCourse = () => {
    setEditingCourse(null);
    setCourseForm({ title: '', description: '', department: 'CSE', category: 'Core', totalLessons: '10' });
    setCourseModal(true);
  };
  const openEditCourse = (c: Course) => {
    setEditingCourse(c);
    setCourseForm({ title: c.title, description: c.description, department: c.department, category: c.category, totalLessons: String(c.totalLessons) });
    setCourseModal(true);
  };
  const saveCourse = () => {
    if (!courseForm.title) { toast({ title: 'Error', description: 'Title is required', variant: 'destructive' }); return; }
    if (editingCourse) {
      setCoursesList(prev => prev.map(c => c.id === editingCourse.id ? { ...c, title: courseForm.title, description: courseForm.description, department: courseForm.department, category: courseForm.category, totalLessons: parseInt(courseForm.totalLessons) } : c));
      toast({ title: 'Course Updated' });
    } else {
      const newCourse: Course = {
        id: `c${Date.now()}`, title: courseForm.title, description: courseForm.description,
        instructor: 'You', department: courseForm.department, thumbnail: '',
        totalLessons: parseInt(courseForm.totalLessons), enrolledStudents: 0, rating: 0, category: courseForm.category,
      };
      setCoursesList(prev => [...prev, newCourse]);
      toast({ title: 'Course Created', description: `${courseForm.title} added successfully` });
    }
    setCourseModal(false);
  };
  const deleteCourse = (id: string) => {
    setCoursesList(prev => prev.filter(c => c.id !== id));
    toast({ title: 'Course Deleted' });
  };

  // --- Quiz Builder ---
  const openCreateQuiz = () => {
    setEditingQuiz(null);
    setQuizForm({ title: '', courseId: coursesList[0]?.id || '', timeLimit: '15' });
    setQuestions([]);
    setCurrentQuestion({ question: '', options: ['', '', '', ''], correctAnswer: 0 });
    setQuizModal(true);
  };
  const openEditQuiz = (q: QuizData) => {
    setEditingQuiz(q);
    setQuizForm({ title: q.title, courseId: q.courseId, timeLimit: String(q.timeLimit) });
    setQuestions([...q.questions]);
    setCurrentQuestion({ question: '', options: ['', '', '', ''], correctAnswer: 0 });
    setQuizModal(true);
  };

  const addQuestion = () => {
    if (!currentQuestion.question || currentQuestion.options.some(o => !o.trim())) {
      toast({ title: 'Error', description: 'Fill in the question and all options', variant: 'destructive' });
      return;
    }
    setQuestions(prev => [...prev, { id: `q_${Date.now()}`, ...currentQuestion }]);
    setCurrentQuestion({ question: '', options: ['', '', '', ''], correctAnswer: 0 });
    toast({ title: 'Question Added', description: `${questions.length + 1} questions total` });
  };

  const removeQuestion = (id: string) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  const saveQuiz = (publish: boolean) => {
    if (!quizForm.title || !quizForm.courseId) {
      toast({ title: 'Error', description: 'Title and course are required', variant: 'destructive' }); return;
    }
    if (questions.length === 0) {
      toast({ title: 'Error', description: 'Add at least one question', variant: 'destructive' }); return;
    }
    const course = coursesList.find(c => c.id === quizForm.courseId);
    if (editingQuiz) {
      quizStore.updateQuiz(editingQuiz.id, {
        title: quizForm.title, courseId: quizForm.courseId, courseName: course?.title || '',
        timeLimit: parseInt(quizForm.timeLimit), questions,
        status: publish ? 'published' : editingQuiz.status,
      });
      toast({ title: 'Quiz Updated' });
    } else {
      const newQuiz: QuizData = {
        id: `quiz_${Date.now()}`, title: quizForm.title, courseId: quizForm.courseId,
        courseName: course?.title || '', createdBy: 't1', createdByName: 'You',
        questions, timeLimit: parseInt(quizForm.timeLimit),
        status: publish ? 'published' : 'draft', createdAt: new Date().toISOString().split('T')[0],
      };
      quizStore.addQuiz(newQuiz);
      toast({ title: publish ? 'Quiz Published!' : 'Quiz Saved as Draft' });
    }
    setQuizModal(false);
  };

  const viewResults = (q: QuizData) => {
    setSelectedQuiz(q);
    setResultsModal(true);
  };

  const myQuizzes = quizzes;

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold">Teacher Dashboard</h1>
            <p className="text-muted-foreground text-sm">Manage courses, quizzes, and monitor student progress</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button size="sm" className="gradient-bg border-0" onClick={openAddCourse}><Plus className="w-4 h-4 mr-1" /> Add Course</Button>
            <Button size="sm" variant="outline" onClick={openCreateQuiz}><ClipboardList className="w-4 h-4 mr-1" /> Create Quiz</Button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Students" value={students.length} icon={Users} trend={{ value: 5, positive: true }} />
          <StatCard title="My Courses" value={coursesList.length} icon={BookOpen} />
          <StatCard title="Total Quizzes" value={myQuizzes.length} icon={ClipboardList} />
          <StatCard title="At-Risk Students" value={weakStudents.length} icon={AlertTriangle} />
        </div>

        <Tabs defaultValue="quizzes">
          <TabsList>
            <TabsTrigger value="quizzes">Quizzes ({myQuizzes.length})</TabsTrigger>
            <TabsTrigger value="courses">Courses ({coursesList.length})</TabsTrigger>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          {/* Quizzes Tab */}
          <TabsContent value="quizzes" className="mt-4">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">My Quizzes</h3>
                <Button size="sm" className="gradient-bg border-0" onClick={openCreateQuiz}><Plus className="w-4 h-4 mr-1" /> Create Quiz</Button>
              </div>
              {myQuizzes.length === 0 ? (
                <div className="text-center py-12">
                  <ClipboardList className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                  <p className="text-muted-foreground">No quizzes yet. Create your first quiz!</p>
                </div>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead>Questions</TableHead>
                        <TableHead>Time</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Attempts</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {myQuizzes.map(q => {
                        const attemptCount = quizStore.getAttemptsByQuiz(q.id).length;
                        return (
                          <TableRow key={q.id}>
                            <TableCell className="font-medium">{q.title}</TableCell>
                            <TableCell className="text-sm">{q.courseName}</TableCell>
                            <TableCell>{q.questions.length}</TableCell>
                            <TableCell>{q.timeLimit} min</TableCell>
                            <TableCell>
                              <Badge variant={q.status === 'published' ? 'default' : q.status === 'draft' ? 'secondary' : 'outline'}>
                                {q.status}
                              </Badge>
                            </TableCell>
                            <TableCell>{attemptCount}</TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                {q.status === 'draft' && (
                                  <Button size="icon" variant="ghost" className="h-8 w-8 text-primary" onClick={() => { quizStore.publishQuiz(q.id); toast({ title: 'Quiz Published!' }); }}>
                                    <CheckCircle className="w-3.5 h-3.5" />
                                  </Button>
                                )}
                                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => viewResults(q)}>
                                  <Eye className="w-3.5 h-3.5" />
                                </Button>
                                <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => openEditQuiz(q)}>
                                  <Pencil className="w-3.5 h-3.5" />
                                </Button>
                                <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => { quizStore.deleteQuiz(q.id); toast({ title: 'Quiz Deleted' }); }}>
                                  <Trash2 className="w-3.5 h-3.5" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Courses Tab */}
          <TabsContent value="courses" className="mt-4">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">My Courses</h3>
                <Button size="sm" className="gradient-bg border-0" onClick={openAddCourse}><Plus className="w-4 h-4 mr-1" /> Add Course</Button>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Title</TableHead>
                      <TableHead>Department</TableHead>
                      <TableHead>Category</TableHead>
                      <TableHead>Lessons</TableHead>
                      <TableHead>Enrolled</TableHead>
                      <TableHead>Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {coursesList.map(c => (
                      <TableRow key={c.id}>
                        <TableCell className="font-medium">{c.title}</TableCell>
                        <TableCell><Badge variant="secondary">{c.department}</Badge></TableCell>
                        <TableCell>{c.category}</TableCell>
                        <TableCell>{c.totalLessons}</TableCell>
                        <TableCell>{c.enrolledStudents}</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => openEditCourse(c)}><Pencil className="w-3.5 h-3.5" /></Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" onClick={() => deleteCourse(c.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          {/* Students Tab */}
          <TabsContent value="students" className="mt-4">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Student Progress</h3>
              </div>
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Student</TableHead>
                      <TableHead>Course</TableHead>
                      <TableHead>Progress</TableHead>
                      <TableHead>Quiz Avg</TableHead>
                      <TableHead>Last Active</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {studentProgress.map(sp => {
                      const course = coursesList.find(c => c.id === sp.courseId);
                      return (
                        <TableRow key={sp.studentId}>
                          <TableCell className="font-medium">{sp.studentName}</TableCell>
                          <TableCell className="text-sm">{course?.title}</TableCell>
                          <TableCell>
                            <div className="flex items-center gap-2">
                              <Progress value={sp.progress} className="h-1.5 w-20" />
                              <span className="text-xs">{sp.progress}%</span>
                            </div>
                          </TableCell>
                          <TableCell>
                            <span className={sp.quizAverage < 60 ? 'text-destructive font-medium' : ''}>{sp.quizAverage}%</span>
                          </TableCell>
                          <TableCell className="text-sm text-muted-foreground">{sp.lastActive}</TableCell>
                          <TableCell>
                            <Badge variant={sp.quizAverage >= 80 ? 'default' : sp.quizAverage >= 60 ? 'secondary' : 'destructive'}>
                              {sp.quizAverage >= 80 ? 'Excellent' : sp.quizAverage >= 60 ? 'Good' : 'At Risk'}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      );
                    })}
                  </TableBody>
                </Table>
              </div>
            </div>

            {/* Weak Students Alert */}
            {weakStudents.length > 0 && (
              <div className="stat-card border-destructive/20 mt-4">
                <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-4 h-4 text-destructive" /> Students Needing Attention
                </h3>
                <div className="space-y-3">
                  {weakStudents.map(s => (
                    <div key={s.studentId} className="flex items-center justify-between p-3 rounded-lg bg-destructive/5">
                      <div>
                        <p className="font-medium text-sm">{s.studentName}</p>
                        <p className="text-xs text-muted-foreground">Quiz avg: {s.quizAverage}%</p>
                      </div>
                      <Button size="sm" variant="outline">Reach Out</Button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </TabsContent>

          {/* Analytics Tab */}
          <TabsContent value="analytics" className="mt-4">
            <div className="grid lg:grid-cols-2 gap-6">
              <PerformanceTrendChart />
              <QuizDistributionChart />
              <EngagementPieChart />
            </div>
          </TabsContent>
        </Tabs>
      </div>

      {/* Course Modal */}
      <Dialog open={courseModal} onOpenChange={setCourseModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">{editingCourse ? 'Edit Course' : 'Add New Course'}</DialogTitle>
            <DialogDescription>Fill in the course details below.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Course Title *</Label>
              <Input value={courseForm.title} onChange={e => setCourseForm(p => ({ ...p, title: e.target.value }))} placeholder="e.g. Data Structures" />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={courseForm.description} onChange={e => setCourseForm(p => ({ ...p, description: e.target.value }))} placeholder="Brief description" rows={3} />
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-2">
                <Label>Department</Label>
                <Select value={courseForm.department} onValueChange={v => setCourseForm(p => ({ ...p, department: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="CSE">CSE</SelectItem>
                    <SelectItem value="AI&DS">AI&DS</SelectItem>
                    <SelectItem value="IT">IT</SelectItem>
                    <SelectItem value="ECE">ECE</SelectItem>
                    <SelectItem value="EEE">EEE</SelectItem>
                    <SelectItem value="MECH">MECH</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={courseForm.category} onValueChange={v => setCourseForm(p => ({ ...p, category: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Core">Core</SelectItem>
                    <SelectItem value="Elective">Elective</SelectItem>
                    <SelectItem value="Lab">Lab</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Lessons</Label>
                <Input type="number" value={courseForm.totalLessons} onChange={e => setCourseForm(p => ({ ...p, totalLessons: e.target.value }))} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCourseModal(false)}>Cancel</Button>
            <Button className="gradient-bg border-0" onClick={saveCourse}>{editingCourse ? 'Update' : 'Create'} Course</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Quiz Builder Modal */}
      <Dialog open={quizModal} onOpenChange={setQuizModal}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="font-display">{editingQuiz ? 'Edit Quiz' : 'Create New Quiz'}</DialogTitle>
            <DialogDescription>Build your quiz with multiple choice questions.</DialogDescription>
          </DialogHeader>
          <div className="space-y-5 py-2">
            {/* Quiz info */}
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-2 col-span-2">
                <Label>Quiz Title *</Label>
                <Input value={quizForm.title} onChange={e => setQuizForm(p => ({ ...p, title: e.target.value }))} placeholder="e.g. Arrays & Linked Lists" />
              </div>
              <div className="space-y-2">
                <Label>Course *</Label>
                <Select value={quizForm.courseId} onValueChange={v => setQuizForm(p => ({ ...p, courseId: v }))}>
                  <SelectTrigger><SelectValue placeholder="Select course" /></SelectTrigger>
                  <SelectContent>
                    {coursesList.map(c => <SelectItem key={c.id} value={c.id}>{c.title}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Time Limit (min)</Label>
                <Input type="number" value={quizForm.timeLimit} onChange={e => setQuizForm(p => ({ ...p, timeLimit: e.target.value }))} />
              </div>
            </div>

            {/* Added questions */}
            {questions.length > 0 && (
              <div>
                <Label className="mb-2 block">Added Questions ({questions.length})</Label>
                <div className="space-y-2 max-h-40 overflow-y-auto">
                  {questions.map((q, i) => (
                    <div key={q.id} className="flex items-center justify-between p-2.5 rounded-lg bg-secondary/50 text-sm">
                      <span className="truncate flex-1"><span className="font-medium">Q{i + 1}.</span> {q.question}</span>
                      <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive flex-shrink-0" onClick={() => removeQuestion(q.id)}>
                        <Trash2 className="w-3.5 h-3.5" />
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Add question form */}
            <div className="border border-border rounded-xl p-4 space-y-3">
              <Label className="text-primary font-semibold">Add Question</Label>
              <Input value={currentQuestion.question} onChange={e => setCurrentQuestion(p => ({ ...p, question: e.target.value }))}
                placeholder="Enter your question" />
              <div className="grid grid-cols-2 gap-2">
                {currentQuestion.options.map((opt, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <button onClick={() => setCurrentQuestion(p => ({ ...p, correctAnswer: i }))}
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold flex-shrink-0 transition-all ${
                        currentQuestion.correctAnswer === i ? 'gradient-bg text-primary-foreground' : 'bg-secondary hover:bg-accent'
                      }`}>
                      {String.fromCharCode(65 + i)}
                    </button>
                    <Input value={opt} onChange={e => {
                      const opts = [...currentQuestion.options];
                      opts[i] = e.target.value;
                      setCurrentQuestion(p => ({ ...p, options: opts }));
                    }} placeholder={`Option ${String.fromCharCode(65 + i)}`} className="h-9" />
                  </div>
                ))}
              </div>
              <p className="text-xs text-muted-foreground">Click a letter to mark the correct answer (highlighted = correct)</p>
              <Button size="sm" variant="outline" onClick={addQuestion}><Plus className="w-3.5 h-3.5 mr-1" /> Add Question</Button>
            </div>
          </div>
          <DialogFooter className="flex gap-2">
            <Button variant="outline" onClick={() => setQuizModal(false)}>Cancel</Button>
            <Button variant="secondary" onClick={() => saveQuiz(false)}>Save as Draft</Button>
            <Button className="gradient-bg border-0" onClick={() => saveQuiz(true)}>Publish Quiz</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Quiz Results Modal */}
      <Dialog open={resultsModal} onOpenChange={setResultsModal}>
        <DialogContent className="max-w-lg">
          <DialogHeader>
            <DialogTitle className="font-display">Quiz Results: {selectedQuiz?.title}</DialogTitle>
            <DialogDescription>View student performance on this quiz.</DialogDescription>
          </DialogHeader>
          {selectedQuiz && (() => {
            const attempts = quizStore.getAttemptsByQuiz(selectedQuiz.id);
            return attempts.length === 0 ? (
              <p className="text-center text-muted-foreground py-8">No attempts yet</p>
            ) : (
              <div className="space-y-3">
                {attempts.map((a, i) => (
                  <div key={i} className="flex items-center justify-between p-3 rounded-lg bg-secondary/50">
                    <div>
                      <p className="font-medium text-sm">{a.studentName}</p>
                      <p className="text-xs text-muted-foreground">{a.completedAt}</p>
                    </div>
                    <div className="text-right">
                      <span className="font-bold">{a.score}/{a.totalQuestions}</span>
                      <Badge className="ml-2" variant={Math.round((a.score / a.totalQuestions) * 100) >= 80 ? 'default' : 'secondary'}>
                        {Math.round((a.score / a.totalQuestions) * 100)}%
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            );
          })()}
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
