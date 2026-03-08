import { DashboardLayout } from '@/layouts/DashboardLayout';
import { StatCard } from '@/components/StatCard';
import { CourseCard } from '@/components/CourseCard';
import { PerformanceTrendChart } from '@/components/charts/AnalyticsCharts';
import { DailyGoals, StudyStreak } from '@/components/InteractiveWidgets';
import { courses, quizzes, activities, leaderboard, weakTopics } from '@/data/mockData';
import { useQuizzes, useQuizAttempts } from '@/hooks/useQuizStore';
import { useAuth } from '@/hooks/useAuth';
import { BookOpen, CheckCircle, Trophy, Flame, Brain, Target, Lightbulb, Clock, ChevronRight, Star, Zap, Sparkles, ClipboardList, ArrowRight } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function StudentDashboard() {
  const navigate = useNavigate();
  const { userName, profile } = useAuth();
  const allQuizzes = useQuizzes();
  const attempts = useQuizAttempts();
  const enrolledCourses = courses.slice(0, 5);
  const avgScore = Math.round(quizzes.reduce((a, q) => a + ((q.score || 0) / q.maxScore) * 100, 0) / quizzes.length);
  const [expandedQuiz, setExpandedQuiz] = useState<string | null>(null);
  
  const publishedQuizzes = allQuizzes.filter(q => q.status === 'published');
  const myAttempts = attempts.filter(a => a.studentId === 's1');
  const displayName = userName || 'Student';

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        {/* Welcome Hero */}
        <div className="relative rounded-3xl overflow-hidden">
          <div className="gradient-bg p-6 md:p-8 relative">
            <div className="absolute top-0 right-0 w-72 h-72 bg-white/5 rounded-full -translate-y-1/3 translate-x-1/4" />
            <div className="absolute bottom-0 left-1/3 w-40 h-40 bg-white/5 rounded-full translate-y-1/2" />
            <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-white/10 rounded-full animate-float" />
            <div className="relative flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Sparkles className="w-5 h-5 text-primary-foreground/80" />
                  <span className="text-primary-foreground/70 text-sm font-medium">Good morning!</span>
                </div>
                <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-foreground">Welcome back, {displayName}! 👋</h1>
                <p className="mt-2 text-primary-foreground/80">You're making great progress. Keep up the momentum!</p>
                <div className="flex gap-2 mt-4">
                  <Badge className="bg-white/15 text-white border-white/20 backdrop-blur-sm"><Zap className="w-3 h-3 mr-1" /> Level {profile?.level || 1}</Badge>
                  <Badge className="bg-white/15 text-white border-white/20 backdrop-blur-sm"><Trophy className="w-3 h-3 mr-1" /> {profile?.xp || 0} XP</Badge>
                  <Badge className="bg-white/15 text-white border-white/20 backdrop-blur-sm"><Star className="w-3 h-3 mr-1 fill-white" /> Top 15%</Badge>
                </div>
              </div>
              <div className="flex items-center gap-3 bg-white/15 backdrop-blur-sm rounded-2xl px-5 py-4 border border-white/10">
                <Flame className="w-8 h-8 text-primary-foreground" />
                <div>
                  <span className="font-display font-bold text-2xl text-primary-foreground">{profile?.streak_days || 0}</span>
                  <p className="text-xs text-primary-foreground/70">Day Streak!</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <StatCard title="Courses Enrolled" value={enrolledCourses.length} icon={BookOpen} trend={{ value: 12, positive: true }} gradient="primary" />
          <StatCard title="Lessons Done" value={67} subtitle="of 118 total" icon={CheckCircle} trend={{ value: 8, positive: true }} gradient="cool" />
          <StatCard title="Quiz Average" value={`${avgScore}%`} icon={Trophy} trend={{ value: 5, positive: true }} gradient="warm" />
          <StatCard title="Study Streak" value={`${profile?.streak_days || 0} days`} icon={Flame} trend={{ value: 40, positive: true }} gradient="primary" />
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Continue Learning */}
          <div className="lg:col-span-2 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="font-display font-bold text-lg">Continue Learning</h2>
              <a href="/courses" className="text-sm text-primary font-medium flex items-center gap-1 hover:gap-2 transition-all">View all <ChevronRight className="w-3 h-3" /></a>
            </div>
            <div className="space-y-3">
              {enrolledCourses.slice(0, 3).map((course, i) => (
                <div key={course.id} className="stat-card flex items-center gap-4 group cursor-pointer"
                  onClick={() => navigate(`/courses/${course.id}`)}
                  style={{ animationDelay: `${i * 0.1}s` }}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform duration-300 ${
                    i === 0 ? 'gradient-bg' : i === 1 ? 'gradient-cool' : 'gradient-warm'
                  }`}>
                    <BookOpen className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate group-hover:text-primary transition-colors">{course.title}</h4>
                    <p className="text-xs text-muted-foreground mt-0.5">{course.completedLessons}/{course.totalLessons} lessons • {course.instructor}</p>
                    <Progress value={course.progress} className="h-1.5 mt-2" />
                  </div>
                  <div className="text-right">
                    <span className="text-lg font-display font-bold text-primary">{course.progress}%</span>
                    <Button size="sm" variant="outline" className="mt-1 text-xs h-7 border-primary/20 hover:bg-primary hover:text-primary-foreground transition-all block">Resume</Button>
                  </div>
                </div>
              ))}
            </div>

            <PerformanceTrendChart />

            {/* Quiz Scores */}
            <div>
              <h2 className="font-display font-bold text-lg mb-4">Recent Quiz Scores</h2>
              <div className="grid sm:grid-cols-2 gap-3">
                {quizzes.map(q => {
                  const pct = Math.round(((q.score || 0) / q.maxScore) * 100);
                  return (
                    <div key={q.id} className="stat-card cursor-pointer" onClick={() => setExpandedQuiz(expandedQuiz === q.id ? null : q.id)}>
                      <h4 className="font-medium text-sm">{q.title}</h4>
                      <div className="flex items-end justify-between mt-2">
                        <div>
                          <span className="text-3xl font-display font-bold">{q.score}</span>
                          <span className="text-muted-foreground text-sm">/{q.maxScore}</span>
                        </div>
                        <Badge className={pct >= 80 ? 'gradient-bg border-0 text-primary-foreground' : ''} variant={pct >= 80 ? 'default' : 'secondary'}>
                          {pct}%
                        </Badge>
                      </div>
                      <Progress value={pct} className="h-2 mt-3" />
                      {expandedQuiz === q.id && (
                        <div className="mt-3 pt-3 border-t border-border text-xs text-muted-foreground space-y-1 animate-fade-in">
                          <p>Questions: {q.totalQuestions}</p>
                          <p>Correct: {q.score}/{q.maxScore}</p>
                          {q.completedAt && <p>Completed: {q.completedAt}</p>}
                          <Button size="sm" variant="outline" className="mt-2 text-xs h-7">Review Answers</Button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <DailyGoals />
            <StudyStreak />

            {/* AI Study Advisor */}
            <div className="stat-card border-primary/30 relative overflow-hidden" id="advisor">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="relative">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-8 h-8 rounded-xl gradient-bg flex items-center justify-center animate-pulse-glow">
                    <Brain className="w-4 h-4 text-primary-foreground" />
                  </div>
                  <h3 className="font-display font-semibold">AI Study Advisor</h3>
                  <Badge className="gradient-bg border-0 text-primary-foreground text-[10px]">AI</Badge>
                </div>
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1 uppercase tracking-wider"><Target className="w-3 h-3" /> Weak Topics</p>
                    {weakTopics.map(t => (
                      <div key={t.topic} className="mb-2.5">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="font-medium">{t.topic}</span>
                          <span className="text-destructive font-semibold">{t.confidence}%</span>
                        </div>
                        <Progress value={t.confidence} className="h-1.5" />
                      </div>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-2 flex items-center gap-1 uppercase tracking-wider"><Lightbulb className="w-3 h-3" /> Suggestions</p>
                    {weakTopics.map(t => (
                      <p key={t.topic} className="text-xs text-muted-foreground mb-1.5 pl-3 border-l-2 border-primary/30">
                        {t.suggestion}
                      </p>
                    ))}
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-muted-foreground mb-2 uppercase tracking-wider">Recommended</p>
                    <div className="flex gap-2 flex-wrap">
                      <Badge variant="outline" className="text-xs cursor-pointer hover:bg-accent transition-colors border-primary/20">Advanced DSA</Badge>
                      <Badge variant="outline" className="text-xs cursor-pointer hover:bg-accent transition-colors border-primary/20">Algo Design</Badge>
                      <Badge variant="outline" className="text-xs cursor-pointer hover:bg-accent transition-colors border-primary/20">System Design</Badge>
                    </div>
                  </div>
                  <div className="p-3 rounded-xl bg-primary/5 border border-primary/10 mt-2">
                    <p className="text-xs text-primary font-medium cursor-pointer hover:underline flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Chat with AI Tutor for personalized help →
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Leaderboard */}
            <div className="stat-card">
              <h3 className="font-display font-semibold mb-3 flex items-center gap-2"><Star className="w-4 h-4 text-warning fill-warning" /> Leaderboard</h3>
              <div className="space-y-1.5">
                {leaderboard.map(l => (
                  <div key={l.rank} className={`flex items-center gap-3 p-2.5 rounded-xl text-sm transition-all hover:bg-accent/50 ${l.rank <= 3 ? 'bg-accent/30' : ''}`}>
                    <span className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-bold ${
                      l.rank === 1 ? 'gradient-bg text-primary-foreground' :
                      l.rank === 2 ? 'gradient-warm text-primary-foreground' :
                      l.rank === 3 ? 'gradient-cool text-primary-foreground' :
                      'bg-secondary text-muted-foreground'
                    }`}>{l.rank}</span>
                    <span className="flex-1 font-medium text-sm">{l.name}</span>
                    <div className="text-right">
                      <span className="text-xs font-semibold">{l.score}</span>
                      <p className="text-[10px] text-muted-foreground flex items-center gap-0.5 justify-end"><Flame className="w-2.5 h-2.5 text-warning" />{l.streak}d</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity */}
            <div className="stat-card">
              <h3 className="font-display font-semibold mb-3 flex items-center gap-2"><Clock className="w-4 h-4 text-primary" /> Recent Activity</h3>
              <div className="space-y-3 relative">
                <div className="absolute left-[11px] top-3 bottom-3 w-0.5 bg-gradient-to-b from-primary/30 via-primary/10 to-transparent" />
                {activities.map(a => (
                  <div key={a.id} className="flex gap-3 text-sm relative">
                    <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5 z-10 border-2 border-background">
                      <CheckCircle className="w-3 h-3 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-xs">{a.action}</p>
                      <p className="text-xs text-muted-foreground">{a.detail}</p>
                      <p className="text-[10px] text-muted-foreground/60 mt-0.5">{a.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Available Quizzes */}
        <div>
          <h2 className="font-display font-bold text-lg mb-4 flex items-center gap-2">
            <ClipboardList className="w-5 h-5 text-primary" /> Available Quizzes
          </h2>
          {publishedQuizzes.length === 0 ? (
            <div className="stat-card text-center py-8">
              <p className="text-muted-foreground">No quizzes available right now</p>
            </div>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {publishedQuizzes.map(q => {
                const attempted = myAttempts.find(a => a.quizId === q.id);
                return (
                  <div key={q.id} className="stat-card space-y-3 group cursor-pointer hover:border-primary/30 transition-all"
                    onClick={() => navigate(`/quiz/${q.id}`)}>
                    <div className="flex items-start justify-between">
                      <div>
                        <h4 className="font-medium text-sm group-hover:text-primary transition-colors">{q.title}</h4>
                        <p className="text-xs text-muted-foreground mt-0.5">{q.courseName}</p>
                      </div>
                      {attempted ? (
                        <Badge className="gradient-bg border-0 text-primary-foreground">{Math.round((attempted.score / attempted.totalQuestions) * 100)}%</Badge>
                      ) : (
                        <Badge variant="outline">New</Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><ClipboardList className="w-3 h-3" /> {q.questions.length} Qs</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {q.timeLimit} min</span>
                    </div>
                    <Button size="sm" className={attempted ? 'w-full' : 'w-full gradient-bg border-0'} variant={attempted ? 'outline' : 'default'}>
                      {attempted ? 'Retake Quiz' : 'Take Quiz'} <ArrowRight className="w-3.5 h-3.5 ml-1" />
                    </Button>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* Enrolled Courses */}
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
