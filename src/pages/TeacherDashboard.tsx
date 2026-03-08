import { DashboardLayout } from '@/layouts/DashboardLayout';
import { StatCard } from '@/components/StatCard';
import { courses, studentProgress, students } from '@/data/mockData';
import { PerformanceTrendChart, QuizDistributionChart, EngagementPieChart } from '@/components/charts/AnalyticsCharts';
import { Users, BookOpen, BarChart3, AlertTriangle, Plus, Upload, ClipboardList } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';

export default function TeacherDashboard() {
  const weakStudents = studentProgress.filter(s => s.quizAverage < 60);

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold">Teacher Dashboard</h1>
            <p className="text-muted-foreground text-sm">Manage courses and monitor student progress</p>
          </div>
          <div className="flex gap-2 flex-wrap">
            <Button size="sm" className="gradient-bg border-0"><Plus className="w-4 h-4 mr-1" /> Add Course</Button>
            <Button size="sm" variant="outline"><Upload className="w-4 h-4 mr-1" /> Upload Lesson</Button>
            <Button size="sm" variant="outline"><ClipboardList className="w-4 h-4 mr-1" /> Create Quiz</Button>
          </div>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Total Students" value={students.length} icon={Users} trend={{ value: 5, positive: true }} />
          <StatCard title="Active Courses" value={courses.length} icon={BookOpen} />
          <StatCard title="Avg Class Score" value="78%" icon={BarChart3} trend={{ value: 3, positive: true }} />
          <StatCard title="At-Risk Students" value={weakStudents.length} icon={AlertTriangle} />
        </div>

        <div className="grid lg:grid-cols-2 gap-6">
          <PerformanceTrendChart />
          <QuizDistributionChart />
        </div>

        {/* Student Progress Table */}
        <div className="stat-card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-display font-semibold">Student Progress</h3>
            <Button variant="outline" size="sm">View All</Button>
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
                  const course = courses.find(c => c.id === sp.courseId);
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

        <div className="grid lg:grid-cols-2 gap-6">
          <EngagementPieChart />
          {/* Weak Students Alert */}
          <div className="stat-card border-destructive/20">
            <h3 className="font-display font-semibold mb-4 flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-destructive" /> Students Needing Attention
            </h3>
            {weakStudents.length === 0 ? (
              <p className="text-sm text-muted-foreground">All students are performing well!</p>
            ) : (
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
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
