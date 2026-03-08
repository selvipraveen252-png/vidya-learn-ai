import { DashboardLayout } from '@/layouts/DashboardLayout';
import { StatCard } from '@/components/StatCard';
import { CourseCard } from '@/components/CourseCard';
import { PerformanceTrendChart } from '@/components/charts/AnalyticsCharts';
import { courses, quizzes, activities, leaderboard, weakTopics, currentUser } from '@/data/mockData';
import { BookOpen, CheckCircle, Trophy, Flame, Brain, Target, Lightbulb, Clock, ChevronRight, Star } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';

export default function StudentDashboard() {
  const enrolledCourses = courses.slice(0, 5);
  const avgScore = Math.round(quizzes.reduce((a, q) => a + ((q.score || 0) / q.maxScore) * 100, 0) / quizzes.length);

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Welcome */}
        <div className="gradient-bg rounded-2xl p-6 md:p-8 text-primary-foreground">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold">Welcome back, {currentUser.name}! 👋</h1>
              <p className="mt-1 opacity-90">Continue your learning journey. You're doing great!</p>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-2">
              <Flame className="w-5 h-5" />
              <span className="font-semibold">7 Day Streak!</span>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Courses Enrolled" value={enrolledCourses.length} icon={BookOpen} trend={{ value: 12, positive: true }} />
          <StatCard title="Lessons Completed" value={67} subtitle="of 118 total" icon={CheckCircle} trend={{ value: 8, positive: true }} />
          <StatCard title="Avg Quiz Score" value={`${avgScore}%`} icon={Trophy} trend={{ value: 5, positive: true }} />
          <StatCard title="Study Streak" value="7 days" icon={Flame} trend={{ value: 40, positive: true }} />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Continue Learning */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg">Continue Learning</h2>
              <a href="/courses" className="text-sm text-primary flex items-center gap-1 hover:underline">View all <ChevronRight className="w-3 h-3" /></a>
            </div>
            <div className="space-y-3">
              {enrolledCourses.slice(0, 3).map(course => (
                <div key={course.id} className="stat-card flex items-center gap-4">
                  <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0">
                    <BookOpen className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{course.title}</h4>
                    <p className="text-xs text-muted-foreground">{course.completedLessons}/{course.totalLessons} lessons</p>
                    <Progress value={course.progress} className="h-1.5 mt-1.5" />
                  </div>
                  <span className="text-sm font-semibold text-primary">{course.progress}%</span>
                </div>
              ))}
            </div>

            {/* Performance Chart */}
            <PerformanceTrendChart />
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* AI Study Advisor */}
            <div className="stat-card border-primary/20" id="advisor">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
                  <Brain className="w-4 h-4 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold">AI Study Advisor</h3>
                <Badge variant="secondary" className="text-xs">AI</Badge>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1"><Target className="w-3 h-3" /> Weak Topics</p>
                  {weakTopics.map(t => (
                    <div key={t.topic} className="mb-2">
                      <div className="flex justify-between text-xs mb-0.5">
                        <span>{t.topic}</span>
                        <span className="text-destructive">{t.confidence}%</span>
                      </div>
                      <Progress value={t.confidence} className="h-1" />
                    </div>
                  ))}
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2 flex items-center gap-1"><Lightbulb className="w-3 h-3" /> Suggestions</p>
                  {weakTopics.map(t => (
                    <p key={t.topic} className="text-xs text-muted-foreground mb-1">• {t.suggestion}</p>
                  ))}
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground mb-2">Recommended Courses</p>
                  <div className="flex gap-2">
                    <Badge variant="outline" className="text-xs">Advanced DSA</Badge>
                    <Badge variant="outline" className="text-xs">Algo Design</Badge>
                  </div>
                </div>
              </div>
            </div>

            {/* Leaderboard */}
            <div className="stat-card">
              <h3 className="font-display font-semibold mb-3 flex items-center gap-2"><Star className="w-4 h-4 text-warning" /> Leaderboard</h3>
              <div className="space-y-2">
                {leaderboard.map(l => (
                  <div key={l.rank} className={`flex items-center gap-3 p-2 rounded-lg text-sm ${l.rank <= 3 ? 'bg-accent/50' : ''}`}>
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${l.rank === 1 ? 'gradient-bg text-primary-foreground' : 'bg-secondary text-muted-foreground'}`}>{l.rank}</span>
                    <span className="flex-1 font-medium text-sm">{l.name}</span>
                    <span className="text-xs text-muted-foreground">{l.score} pts</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="stat-card">
              <h3 className="font-display font-semibold mb-3 flex items-center gap-2"><Clock className="w-4 h-4" /> Recent Activity</h3>
              <div className="space-y-3">
                {activities.map(a => (
                  <div key={a.id} className="flex gap-3 text-sm">
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5">
                      <CheckCircle className="w-3 h-3 text-accent-foreground" />
                    </div>
                    <div>
                      <p className="font-medium text-xs">{a.action}</p>
                      <p className="text-xs text-muted-foreground">{a.detail}</p>
                      <p className="text-xs text-muted-foreground">{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Enrolled Courses Grid */}
        <div>
          <h2 className="font-display font-bold text-lg mb-4">Enrolled Courses</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {enrolledCourses.map((c, i) => <CourseCard key={c.id} course={c} index={i} />)}
          </div>
        </div>

        {/* Quiz Scores */}
        <div>
          <h2 className="font-display font-bold text-lg mb-4">Recent Quiz Scores</h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {quizzes.map(q => (
              <div key={q.id} className="stat-card">
                <h4 className="font-medium text-sm">{q.title}</h4>
                <div className="flex items-end justify-between mt-2">
                  <div>
                    <span className="text-2xl font-display font-bold">{q.score}</span>
                    <span className="text-muted-foreground text-sm">/{q.maxScore}</span>
                  </div>
                  <Badge variant={((q.score || 0) / q.maxScore) >= 0.8 ? 'default' : 'secondary'}>
                    {Math.round(((q.score || 0) / q.maxScore) * 100)}%
                  </Badge>
                </div>
                {q.completedAt && <p className="text-xs text-muted-foreground mt-1">{q.completedAt}</p>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
