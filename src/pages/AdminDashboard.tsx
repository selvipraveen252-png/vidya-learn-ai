import { useState } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { StatCard } from '@/components/StatCard';
import { students, teachers, courses, departments } from '@/data/mockData';
import { PerformanceTrendChart, CourseCompletionChart, QuizDistributionChart, EngagementPieChart } from '@/components/charts/AnalyticsCharts';
import { Users, GraduationCap, BookOpen, Building2, Plus, Search, Pencil, Trash2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function AdminDashboard() {
  const [searchQuery, setSearchQuery] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');

  const filteredStudents = students.filter(s => {
    const matchSearch = s.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.registerNumber?.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchDept = deptFilter === 'all' || s.department === deptFilter;
    return matchSearch && matchDept;
  });

  const filteredTeachers = teachers.filter(t => {
    const matchSearch = t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchDept = deptFilter === 'all' || t.department === deptFilter;
    return matchSearch && matchDept;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="font-display text-2xl font-bold">Admin Dashboard</h1>
          <p className="text-muted-foreground text-sm">Manage the entire VidyaAI platform</p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Students" value={students.length} icon={GraduationCap} trend={{ value: 12, positive: true }} />
          <StatCard title="Total Teachers" value={teachers.length} icon={Users} />
          <StatCard title="Active Courses" value={courses.length} icon={BookOpen} trend={{ value: 8, positive: true }} />
          <StatCard title="Departments" value={departments.length} icon={Building2} />
        </div>

        {/* Search & Filters */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search by name, register number, email..." className="pl-9" value={searchQuery} onChange={e => setSearchQuery(e.target.value)} />
          </div>
          <Select value={deptFilter} onValueChange={setDeptFilter}>
            <SelectTrigger className="w-48"><SelectValue placeholder="Department" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map(d => <SelectItem key={d.id} value={d.shortName}>{d.shortName}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <Tabs defaultValue="students">
          <TabsList>
            <TabsTrigger value="students">Students</TabsTrigger>
            <TabsTrigger value="teachers">Teachers</TabsTrigger>
            <TabsTrigger value="courses">Courses</TabsTrigger>
            <TabsTrigger value="departments">Departments</TabsTrigger>
          </TabsList>

          <TabsContent value="students" className="mt-4">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Manage Students ({filteredStudents.length})</h3>
                <Button size="sm" className="gradient-bg border-0"><Plus className="w-4 h-4 mr-1" /> Add Student</Button>
              </div>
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
                            <Button size="icon" variant="ghost" className="h-8 w-8"><Pencil className="w-3.5 h-3.5" /></Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive"><Trash2 className="w-3.5 h-3.5" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="teachers" className="mt-4">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Manage Teachers ({filteredTeachers.length})</h3>
                <Button size="sm" className="gradient-bg border-0"><Plus className="w-4 h-4 mr-1" /> Add Teacher</Button>
              </div>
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
                            <Button size="icon" variant="ghost" className="h-8 w-8"><Pencil className="w-3.5 h-3.5" /></Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive"><Trash2 className="w-3.5 h-3.5" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="courses" className="mt-4">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Manage Courses ({courses.length})</h3>
                <Button size="sm" className="gradient-bg border-0"><Plus className="w-4 h-4 mr-1" /> Add Course</Button>
              </div>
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
                    {courses.map(c => (
                      <TableRow key={c.id}>
                        <TableCell className="font-medium">{c.title}</TableCell>
                        <TableCell className="text-sm">{c.instructor}</TableCell>
                        <TableCell><Badge variant="secondary">{c.department}</Badge></TableCell>
                        <TableCell>{c.enrolledStudents}</TableCell>
                        <TableCell>{c.rating}</TableCell>
                        <TableCell>
                          <div className="flex gap-1">
                            <Button size="icon" variant="ghost" className="h-8 w-8"><Pencil className="w-3.5 h-3.5" /></Button>
                            <Button size="icon" variant="ghost" className="h-8 w-8 text-destructive hover:text-destructive"><Trash2 className="w-3.5 h-3.5" /></Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="departments" className="mt-4">
            <div className="stat-card">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display font-semibold">Manage Departments</h3>
                <Button size="sm" className="gradient-bg border-0"><Plus className="w-4 h-4 mr-1" /> Add Department</Button>
              </div>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {departments.map(d => (
                  <div key={d.id} className="p-4 rounded-xl border border-border/50 bg-secondary/30 space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-display font-semibold text-sm">{d.shortName}</h4>
                      <div className="flex gap-1">
                        <Button size="icon" variant="ghost" className="h-7 w-7"><Pencil className="w-3 h-3" /></Button>
                        <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive"><Trash2 className="w-3 h-3" /></Button>
                      </div>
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

        {/* Analytics */}
        <h2 className="font-display font-bold text-lg">Platform Analytics</h2>
        <div className="grid lg:grid-cols-2 gap-6">
          <PerformanceTrendChart />
          <CourseCompletionChart />
          <QuizDistributionChart />
          <EngagementPieChart />
        </div>
      </div>
    </DashboardLayout>
  );
}
