import { useState } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { StatCard } from '@/components/StatCard';
import { students as initialStudents, teachers as initialTeachers, courses as initialCourses, departments } from '@/data/mockData';
import { quizStore } from '@/data/quizStore';
import { useQuizzes, useQuizAttempts } from '@/hooks/useQuizStore';
import { PerformanceTrendChart, CourseCompletionChart, QuizDistributionChart, EngagementPieChart } from '@/components/charts/AnalyticsCharts';
import { Users, GraduationCap, BookOpen, Building2, Plus, Search, Pencil, Trash2, X, ClipboardList, CheckCircle, Archive, Eye, Shield } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription } from '@/components/ui/dialog';
import { toast } from '@/hooks/use-toast';
import { User, Course } from '@/types';

export default function AdminDashboard() {
  const quizzes = useQuizzes();
  const attempts = useQuizAttempts();
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');

  // Mutable state for CRUD
  const [studentsList, setStudentsList] = useState<User[]>(initialStudents);
  const [teachersList, setTeachersList] = useState<User[]>(initialTeachers);
  const [coursesList, setCoursesList] = useState<Course[]>(initialCourses);

  // Modal state
  const [studentModal, setStudentModal] = useState(false);
  const [teacherModal, setTeacherModal] = useState(false);
  const [courseModal, setCourseModal] = useState(false);
  const [editingItem, setEditingItem] = useState<any>(null);

  // Form state
  const [formData, setFormData] = useState<Record<string, string>>({});

  const filteredStudents = studentsList.filter(s => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || s.name.toLowerCase().includes(q) ||
      (s.registerNumber?.toLowerCase().includes(q)) ||
      s.email.toLowerCase().includes(q);
    const matchDept = deptFilter === 'all' || s.department === deptFilter;
    return matchSearch && matchDept;
  });

  const filteredTeachers = teachersList.filter(t => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || t.name.toLowerCase().includes(q) ||
      t.email.toLowerCase().includes(q);
    const matchDept = deptFilter === 'all' || t.department === deptFilter;
    return matchSearch && matchDept;
  });

  const filteredCourses = coursesList.filter(c => {
    const q = searchQuery.toLowerCase();
    const matchSearch = !q || c.title.toLowerCase().includes(q) ||
      c.instructor.toLowerCase().includes(q);
    const matchDept = deptFilter === 'all' || c.department === deptFilter;
    return matchSearch && matchDept;
  });

  // Student CRUD
  const openAddStudent = () => {
    setEditingItem(null);
    setFormData({ name: '', email: '', department: 'CSE', registerNumber: '', year: '1' });
    setStudentModal(true);
  };
  const openEditStudent = (s: User) => {
    setEditingItem(s);
    setFormData({ name: s.name, email: s.email, department: s.department || '', registerNumber: s.registerNumber || '', year: String(s.year || 1) });
    setStudentModal(true);
  };
  const saveStudent = () => {
    if (!formData.name || !formData.email) {
      toast({ title: 'Error', description: 'Name and email are required', variant: 'destructive' });
      return;
    }
    if (editingItem) {
      setStudentsList(prev => prev.map(s => s.id === editingItem.id
        ? { ...s, name: formData.name, email: formData.email, department: formData.department, registerNumber: formData.registerNumber, year: parseInt(formData.year) }
        : s));
      toast({ title: 'Student Updated', description: `${formData.name} has been updated.` });
    } else {
      const newStudent: User = {
        id: `s${Date.now()}`, name: formData.name, email: formData.email, role: 'student',
        department: formData.department, registerNumber: formData.registerNumber, year: parseInt(formData.year),
      };
      setStudentsList(prev => [...prev, newStudent]);
      toast({ title: 'Student Added', description: `${formData.name} has been added.` });
    }
    setStudentModal(false);
  };
  const deleteStudent = (id: string) => {
    const student = studentsList.find(s => s.id === id);
    setStudentsList(prev => prev.filter(s => s.id !== id));
    toast({ title: 'Student Deleted', description: `${student?.name} has been removed.` });
  };

  // Teacher CRUD
  const openAddTeacher = () => {
    setEditingItem(null);
    setFormData({ name: '', email: '', department: 'CSE' });
    setTeacherModal(true);
  };
  const openEditTeacher = (t: User) => {
    setEditingItem(t);
    setFormData({ name: t.name, email: t.email, department: t.department || '' });
    setTeacherModal(true);
  };
  const saveTeacher = () => {
    if (!formData.name || !formData.email) {
      toast({ title: 'Error', description: 'Name and email are required', variant: 'destructive' });
      return;
    }
    if (editingItem) {
      setTeachersList(prev => prev.map(t => t.id === editingItem.id
        ? { ...t, name: formData.name, email: formData.email, department: formData.department }
        : t));
      toast({ title: 'Teacher Updated', description: `${formData.name} has been updated.` });
    } else {
      const newTeacher: User = {
        id: `t${Date.now()}`, name: formData.name, email: formData.email, role: 'teacher', department: formData.department,
      };
      setTeachersList(prev => [...prev, newTeacher]);
      toast({ title: 'Teacher Added', description: `${formData.name} has been added.` });
    }
    setTeacherModal(false);
  };
  const deleteTeacher = (id: string) => {
    const teacher = teachersList.find(t => t.id === id);
    setTeachersList(prev => prev.filter(t => t.id !== id));
    toast({ title: 'Teacher Deleted', description: `${teacher?.name} has been removed.` });
  };

  // Course CRUD
  const openAddCourse = () => {
    setEditingItem(null);
    setFormData({ title: '', description: '', instructor: '', department: 'CSE', category: 'Core' });
    setCourseModal(true);
  };
  const openEditCourse = (c: Course) => {
    setEditingItem(c);
    setFormData({ title: c.title, description: c.description, instructor: c.instructor, department: c.department, category: c.category });
    setCourseModal(true);
  };
  const saveCourse = () => {
    if (!formData.title || !formData.instructor) {
      toast({ title: 'Error', description: 'Title and instructor are required', variant: 'destructive' });
      return;
    }
    if (editingItem) {
      setCoursesList(prev => prev.map(c => c.id === editingItem.id
        ? { ...c, title: formData.title, description: formData.description, instructor: formData.instructor, department: formData.department, category: formData.category }
        : c));
      toast({ title: 'Course Updated', description: `${formData.title} has been updated.` });
    } else {
      const newCourse: Course = {
        id: `c${Date.now()}`, title: formData.title, description: formData.description, instructor: formData.instructor,
        department: formData.department, thumbnail: '', totalLessons: 0, enrolledStudents: 0, rating: 0, category: formData.category,
      };
      setCoursesList(prev => [...prev, newCourse]);
      toast({ title: 'Course Added', description: `${formData.title} has been added.` });
    }
    setCourseModal(false);
  };
  const deleteCourse = (id: string) => {
    const course = coursesList.find(c => c.id === id);
    setCoursesList(prev => prev.filter(c => c.id !== id));
    toast({ title: 'Course Deleted', description: `${course?.title} has been removed.` });
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="font-display text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground text-sm">Manage the entire VidyaAI platform</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Students" value={studentsList.length} icon={GraduationCap} trend={{ value: 12, positive: true }} />
          <StatCard title="Total Teachers" value={teachersList.length} icon={Users} />
          <StatCard title="Active Courses" value={coursesList.length} icon={BookOpen} trend={{ value: 8, positive: true }} />
          <StatCard title="Departments" value={departments.length} icon={Building2} />
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, register number, email..."
              className="pl-9"
              value={searchQuery}
              onChange={e => setSearchQuery(e.target.value)}
            />
            {searchQuery && (
              <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
          <Select value={deptFilter} onValueChange={setDeptFilter}>
            <SelectTrigger className="w-48"><SelectValue placeholder="Department" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map(d => <SelectItem key={d.id} value={d.shortName}>{d.shortName}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        {searchQuery && (
          <p className="text-sm text-muted-foreground">
            Showing results for "<span className="font-medium text-foreground">{searchQuery}</span>"
            {deptFilter !== 'all' && <> in <Badge variant="secondary" className="ml-1">{deptFilter}</Badge></>}
          </p>
        )}

        <Tabs defaultValue="students">
          <TabsList className="flex-wrap">
            <TabsTrigger value="students">Students ({filteredStudents.length})</TabsTrigger>
            <TabsTrigger value="teachers">Teachers ({filteredTeachers.length})</TabsTrigger>
            <TabsTrigger value="courses">Courses ({filteredCourses.length})</TabsTrigger>
            <TabsTrigger value="quizzes">Quizzes ({quizzes.length})</TabsTrigger>
            <TabsTrigger value="departments">Departments</TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="mt-4">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Manage Students</h3>
                <Button size="sm" className="gradient-bg border-0" onClick={openAddStudent}><Plus className="w-4 h-4 mr-1" /> Add Student</Button>
              </div>
              {filteredStudents.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No students found matching your search.</p>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Register No</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Year</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredStudents.map(s => (
                        <TableRow key={s.id}>
                          <TableCell className="font-medium">{s.name}</TableCell>
                          <TableCell><code className="text-xs bg-secondary px-1.5 py-0.5 rounded">{s.registerNumber}</code></TableCell>
                          <TableCell><Badge variant="secondary">{s.department}</Badge></TableCell>
                          <TableCell>{s.year}</TableCell>
                          <TableCell className="text-sm text-muted-foreground">{s.email}</TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => openEditStudent(s)}><Pencil className="w-3.5 h-3.5" /></Button>
                              <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => deleteStudent(s.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="teachers" className="mt-4">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Manage Teachers</h3>
                <Button size="sm" className="gradient-bg border-0" onClick={openAddTeacher}><Plus className="w-4 h-4 mr-1" /> Add Teacher</Button>
              </div>
              {filteredTeachers.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No teachers found matching your search.</p>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredTeachers.map(t => (
                        <TableRow key={t.id}>
                          <TableCell className="font-medium">{t.name}</TableCell>
                          <TableCell><Badge variant="secondary">{t.department}</Badge></TableCell>
                          <TableCell className="text-sm text-muted-foreground">{t.email}</TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => openEditTeacher(t)}><Pencil className="w-3.5 h-3.5" /></Button>
                              <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => deleteTeacher(t.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>

          <TabsContent value="courses" className="mt-4">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Manage Courses</h3>
                <Button size="sm" className="gradient-bg border-0" onClick={openAddCourse}><Plus className="w-4 h-4 mr-1" /> Add Course</Button>
              </div>
              {filteredCourses.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No courses found matching your search.</p>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Instructor</TableHead>
                        <TableHead>Department</TableHead>
                        <TableHead>Enrolled</TableHead>
                        <TableHead>Rating</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {filteredCourses.map(c => (
                        <TableRow key={c.id}>
                          <TableCell className="font-medium">{c.title}</TableCell>
                          <TableCell className="text-sm">{c.instructor}</TableCell>
                          <TableCell><Badge variant="secondary">{c.department}</Badge></TableCell>
                          <TableCell>{c.enrolledStudents}</TableCell>
                          <TableCell>{c.rating}</TableCell>
                          <TableCell>
                            <div className="flex gap-1">
                              <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => openEditCourse(c)}><Pencil className="w-3.5 h-3.5" /></Button>
                              <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive" onClick={() => deleteCourse(c.id)}><Trash2 className="w-3.5 h-3.5" /></Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}
            </div>
          </TabsContent>

          {/* Quizzes Tab */}
          <TabsContent value="quizzes" className="mt-4">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Manage All Quizzes</h3>
              </div>
              {quizzes.length === 0 ? (
                <p className="text-center text-muted-foreground py-8">No quizzes created yet.</p>
              ) : (
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Course</TableHead>
                        <TableHead>Created By</TableHead>
                        <TableHead>Questions</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead>Attempts</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {quizzes.map(q => {
                        const qAttempts = quizStore.getAttemptsByQuiz(q.id);
                        const avgScore = qAttempts.length > 0 ? Math.round(qAttempts.reduce((a, at) => a + (at.score / at.totalQuestions) * 100, 0) / qAttempts.length) : 0;
                        return (
                          <TableRow key={q.id}>
                            <TableCell className="font-medium">{q.title}</TableCell>
                            <TableCell className="text-sm">{q.courseName}</TableCell>
                            <TableCell className="text-sm">{q.createdByName}</TableCell>
                            <TableCell>{q.questions.length}</TableCell>
                            <TableCell>
                              <Badge variant={q.status === 'published' ? 'default' : q.status === 'draft' ? 'secondary' : 'outline'}>
                                {q.status}
                              </Badge>
                            </TableCell>
                            <TableCell>
                              <span>{qAttempts.length}</span>
                              {qAttempts.length > 0 && <span className="text-xs text-muted-foreground ml-1">(avg {avgScore}%)</span>}
                            </TableCell>
                            <TableCell>
                              <div className="flex gap-1">
                                {q.status === 'draft' && (
                                  <Button size="icon" variant="ghost" className="h-8 w-8 text-primary" title="Publish"
                                    onClick={() => { quizStore.publishQuiz(q.id); toast({ title: 'Quiz Published' }); }}>
                                    <CheckCircle className="w-3.5 h-3.5" />
                                  </Button>
                                )}
                                {q.status === 'published' && (
                                  <Button size="icon" variant="ghost" className="h-8 w-8" title="Archive"
                                    onClick={() => { quizStore.archiveQuiz(q.id); toast({ title: 'Quiz Archived' }); }}>
                                    <Archive className="w-3.5 h-3.5" />
                                  </Button>
                                )}
                                <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive" title="Delete"
                                  onClick={() => { quizStore.deleteQuiz(q.id); toast({ title: 'Quiz Deleted' }); }}>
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

          <TabsContent value="departments" className="mt-4">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Manage Departments</h3>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {departments.map(d => (
                  <div key={d.id} className="p-4 rounded-xl border border-border/50 bg-secondary/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display font-semibold text-sm">{d.shortName}</h4>
                    </div>
                    <p className="text-xs text-muted-foreground">{d.name}</p>
                    <div className="flex gap-4 text-xs text-muted-foreground">
                      <span>{d.studentCount} Students</span>
                      <span>{d.teacherCount} Teachers</span>
                      <span>{d.courseCount} Courses</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </TabsContent>
        </Tabs>

        <h2 className="font-display font-bold text-lg">Platform Analytics</h2>
        <div className="grid lg:grid-cols-2 gap-6">
          <PerformanceTrendChart />
          <CourseCompletionChart />
          <QuizDistributionChart />
          <EngagementPieChart />
        </div>
      </div>

      {/* Student Modal */}
      <Dialog open={studentModal} onOpenChange={setStudentModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">{editingItem ? 'Edit Student' : 'Add New Student'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Full Name *</Label>
              <Input value={formData.name || ''} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} placeholder="Enter student name" />
            </div>
            <div className="space-y-2">
              <Label>Email *</Label>
              <Input type="email" value={formData.email || ''} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} placeholder="student@vidya.ai" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Department</Label>
                <Select value={formData.department || 'CSE'} onValueChange={v => setFormData(p => ({ ...p, department: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {departments.map(d => <SelectItem key={d.id} value={d.shortName}>{d.shortName}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Year</Label>
                <Select value={formData.year || '1'} onValueChange={v => setFormData(p => ({ ...p, year: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1st Year</SelectItem>
                    <SelectItem value="2">2nd Year</SelectItem>
                    <SelectItem value="3">3rd Year</SelectItem>
                    <SelectItem value="4">4th Year</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <div className="space-y-2">
              <Label>Register Number</Label>
              <Input value={formData.registerNumber || ''} onChange={e => setFormData(p => ({ ...p, registerNumber: e.target.value }))} placeholder="e.g. CSE2024001" />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setStudentModal(false)}>Cancel</Button>
            <Button className="gradient-bg border-0" onClick={saveStudent}>{editingItem ? 'Update' : 'Add'} Student</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Teacher Modal */}
      <Dialog open={teacherModal} onOpenChange={setTeacherModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">{editingItem ? 'Edit Teacher' : 'Add New Teacher'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Full Name *</Label>
              <Input value={formData.name || ''} onChange={e => setFormData(p => ({ ...p, name: e.target.value }))} placeholder="Enter teacher name" />
            </div>
            <div className="space-y-2">
              <Label>Email *</Label>
              <Input type="email" value={formData.email || ''} onChange={e => setFormData(p => ({ ...p, email: e.target.value }))} placeholder="teacher@vidya.ai" />
            </div>
            <div className="space-y-2">
              <Label>Department</Label>
              <Select value={formData.department || 'CSE'} onValueChange={v => setFormData(p => ({ ...p, department: v }))}>
                <SelectTrigger><SelectValue /></SelectTrigger>
                <SelectContent>
                  {departments.map(d => <SelectItem key={d.id} value={d.shortName}>{d.shortName}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setTeacherModal(false)}>Cancel</Button>
            <Button className="gradient-bg border-0" onClick={saveTeacher}>{editingItem ? 'Update' : 'Add'} Teacher</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Course Modal */}
      <Dialog open={courseModal} onOpenChange={setCourseModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="font-display">{editingItem ? 'Edit Course' : 'Add New Course'}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 py-2">
            <div className="space-y-2">
              <Label>Course Title *</Label>
              <Input value={formData.title || ''} onChange={e => setFormData(p => ({ ...p, title: e.target.value }))} placeholder="e.g. Data Structures & Algorithms" />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Input value={formData.description || ''} onChange={e => setFormData(p => ({ ...p, description: e.target.value }))} placeholder="Brief course description" />
            </div>
            <div className="space-y-2">
              <Label>Instructor *</Label>
              <Input value={formData.instructor || ''} onChange={e => setFormData(p => ({ ...p, instructor: e.target.value }))} placeholder="Dr. Name" />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Department</Label>
                <Select value={formData.department || 'CSE'} onValueChange={v => setFormData(p => ({ ...p, department: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    {departments.map(d => <SelectItem key={d.id} value={d.shortName}>{d.shortName}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label>Category</Label>
                <Select value={formData.category || 'Core'} onValueChange={v => setFormData(p => ({ ...p, category: v }))}>
                  <SelectTrigger><SelectValue /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Core">Core</SelectItem>
                    <SelectItem value="Elective">Elective</SelectItem>
                    <SelectItem value="Lab">Lab</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCourseModal(false)}>Cancel</Button>
            <Button className="gradient-bg border-0" onClick={saveCourse}>{editingItem ? 'Update' : 'Add'} Course</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}
