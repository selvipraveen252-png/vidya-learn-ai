import { DashboardLayout } from '@/layouts/DashboardLayout';
import { StatCard } from '@/components/StatCard';
import { CourseCard } from '@/components/CourseCard';
import { PerformanceTrendChart } from '@/components/charts/AnalyticsCharts';
import { DailyGoals, StudyStreak } from '@/components/InteractiveWidgets';
import { courses, quizzes, activities, leaderboard, weakTopics, currentUser } from '@/data/mockData';
import { BookOpen, CheckCircle, Trophy, Flame, Brain, Target, Lightbulb, Clock, ChevronRight, Star, Zap } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export default function StudentDashboard() {
  const enrolledCourses = courses.slice(0, 5);
  const avgScore = Math.round(quizzes.reduce((a, q) => a + ((q.score || 0) / q.maxScore) * 100, 0) / quizzes.length);
  const [expandedQuiz, setExpandedQuiz] = useState<string | null>(null);

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Welcome */}
        <div className="gradient-bg rounded-2xl p-6 md:p-8 text-primary-foreground relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-2xl md:text-3xl font-bold">Welcome back, {currentUser.name}! 👋</h1>
              <p className="mt-1 opacity-90">Continue your learning journey. You're on a great streak!</p>
              <div className="flex gap-2 mt-3">
                <Badge className="bg-white/20 text-white border-0"><Zap className="w-3 h-3 mr-1" /> Level 12</Badge>
                <Badge className="bg-white/20 text-white border-0"><Trophy className="w-3 h-3 mr-1" /> 880 XP</Badge>
              </div>
            </div>
            <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-xl px-4 py-3">
              <Flame className="w-6 h-6" />
              <div>
                <span className="font-bold text-lg">7</span>
                <p className="text-xs opacity-80">Day Streak!</p>
              </div>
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
                <div key={course.id} className="stat-card flex items-center gap-4 group cursor-pointer" onClick={() => window.location.href = `/courses/${course.id}`}>
                  <div className="w-12 h-12 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform">
                    <BookOpen className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{course.title}</h4>
                    <p className="text-xs text-muted-foreground">{course.completedLessons}/{course.totalLessons} lessons</p>
                    <Progress value={course.progress} className="h-1.5 mt-1.5" />
                  </div>
                  <div className="text-right">
                    <span className="text-sm font-semibold text-primary">{course.progress}%</span>
                    <Button size="sm" variant="outline" className="mt-1 text-xs h-7 block">Resume</Button>
                  </div>
                </div>
              ))}
            </div>

            {/* Performance Chart */}
            <PerformanceTrendChart />

            {/* Quiz Scores with interactive expand */}
            <div>
              <h2 className="font-display font-bold text-lg mb-4">Recent Quiz Scores</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {quizzes.map(q => (
                  <div key={q.id} className="stat-card cursor-pointer" onClick={() => setExpandedQuiz(expandedQuiz === q.id ? null : q.id)}>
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
                    <Progress value={((q.score || 0) / q.maxScore) * 100} className="h-1.5 mt-2" />
                    {expandedQuiz === q.id && (
                      <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground space-y-1 animate-fade-in">
                        <p>Questions: {q.totalQuestions}</p>
                        <p>Correct: {q.score}/{q.maxScore}</p>
                        {q.completedAt && <p>Completed: {q.completedAt}</p>}
                        <Button size="sm" variant="outline" className="mt-2 text-xs h-7">Review Answers</Button>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            {/* Daily Goals */}
            <DailyGoals />

            {/* Study Streak */}
            <StudyStreak />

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
                  <div className="flex gap-2 flex-wrap">
                    <Badge variant="outline" className="text-xs cursor-pointer hover:bg-accent">Advanced DSA</Badge>
                    <Badge variant="outline" className="text-xs cursor-pointer hover:bg-accent">Algo Design</Badge>
                    <Badge variant="outline" className="text-xs cursor-pointer hover:bg-accent">System Design</Badge>
                  </div>
                </div>
                <p className="text-xs text-primary font-medium mt-2 cursor-pointer hover:underline">
                  💬 Chat with AI Tutor for personalized help →
                </p>
              </div>
            </div>

            {/* Leaderboard */}
            <div className="stat-card">
              <h3 className="font-display font-semibold mb-3 flex items-center gap-2"><Star className="w-4 h-4 text-warning" /> Leaderboard</h3>
              <div className="space-y-2">
                {leaderboard.map(l => (
                  <div key={l.rank} className={`flex items-center gap-3 p-2 rounded-lg text-sm transition-colors hover:bg-accent/30 ${l.rank <= 3 ? 'bg-accent/50' : ''}`}>
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                      l.rank === 1 ? 'gradient-bg text-primary-foreground' :
                      l.rank === 2 ? 'bg-warning/20 text-warning' :
                      l.rank === 3 ? 'bg-info/20 text-info' :
                      'bg-secondary text-muted-foreground'
                    }`}>{l.rank}</span>
                    <span className="flex-1 font-medium text-sm">{l.name}</span>
                    <div className="text-right">
                      <span className="text-xs font-medium">{l.score} pts</span>
                      <p className="text-[10px] text-muted-foreground flex items-center gap-0.5"><Flame className="w-2.5 h-2.5 text-warning" />{l.streak}d</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="stat-card">
              <h3 className="font-display font-semibold mb-3 flex items-center gap-2"><Clock className="w-4 h-4" /> Recent Activity</h3>
              <div className="space-y-3 relative">
                <div className="absolute left-3 top-2 bottom-2 w-px bg-border" />
                {activities.map(a => (
                  <div key={a.id} className="flex gap-3 text-sm relative">
                    <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center flex-shrink-0 mt-0.5 z-10">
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
      </div>
    </DashboardLayout>
  );
}
