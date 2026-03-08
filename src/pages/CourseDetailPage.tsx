import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { courses, getLessonsForCourse } from '@/data/mockData';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Clock, CheckCircle, PlayCircle, FileText, HelpCircle, Users, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function CourseDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const course = courses.find(c => c.id === id) || courses[0];
  const courseLessons = getLessonsForCourse(course.id);

  const handleLessonClick = (lessonId: string) => {
    navigate(`/courses/${course.id}/lesson/${lessonId}`);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        <div className="gradient-bg rounded-2xl p-6 md:p-8 text-primary-foreground">
          <Badge className="bg-white/20 text-white border-0 mb-3">{course.category}</Badge>
          <h1 className="font-display text-2xl md:text-3xl font-bold">{course.title}</h1>
          <p className="mt-2 opacity-90">{course.description}</p>
          <div className="flex flex-wrap gap-4 mt-4 text-sm opacity-90">
            <span className="flex items-center gap-1"><Users className="w-4 h-4" /> {course.enrolledStudents} enrolled</span>
            <span className="flex items-center gap-1"><Star className="w-4 h-4" /> {course.rating} rating</span>
            <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> {course.totalLessons} lessons</span>
            <span>by {course.instructor}</span>
          </div>
          {course.progress !== undefined && (
            <div className="mt-4 max-w-md">
              <div className="flex justify-between text-sm mb-1">
                <span>Your Progress</span>
                <span className="font-semibold">{course.progress}%</span>
              </div>
              <Progress value={course.progress} className="h-2 bg-white/20" />
            </div>
          )}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <h2 className="font-display font-bold text-lg">Lessons</h2>
            <div className="space-y-2">
              {courseLessons.map((lesson) => (
                <div key={lesson.id} className={`stat-card flex items-center gap-4 cursor-pointer group ${lesson.completed ? 'opacity-75' : ''}`}
                  onClick={() => handleLessonClick(lesson.id)}>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${lesson.completed ? 'bg-success/20' : 'bg-accent'}`}>
                    {lesson.completed ? <CheckCircle className="w-4 h-4 text-success" /> :
                      lesson.type === 'video' ? <PlayCircle className="w-4 h-4 text-accent-foreground" /> :
                        lesson.type === 'quiz' ? <HelpCircle className="w-4 h-4 text-accent-foreground" /> :
                          <FileText className="w-4 h-4 text-accent-foreground" />}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-sm group-hover:text-primary transition-colors">{lesson.title}</p>
                    <div className="flex gap-2 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {lesson.duration}</span>
                      <Badge variant="secondary" className="text-xs capitalize">{lesson.type}</Badge>
                    </div>
                  </div>
                  <Button size="sm" variant={lesson.completed ? 'secondary' : 'default'}
                    className={!lesson.completed ? 'gradient-bg border-0' : ''}
                    onClick={e => { e.stopPropagation(); handleLessonClick(lesson.id); }}>
                    {lesson.completed ? 'Review' : 'Start'}
                  </Button>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-4">
            <div className="stat-card">
              <h3 className="font-display font-semibold mb-3">Course Stats</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between"><span className="text-muted-foreground">Total Lessons</span><span className="font-medium">{course.totalLessons}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Completed</span><span className="font-medium">{course.completedLessons}</span></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Department</span><Badge variant="secondary">{course.department}</Badge></div>
                <div className="flex justify-between"><span className="text-muted-foreground">Category</span><span className="font-medium">{course.category}</span></div>
              </div>
            </div>
            <div className="stat-card">
              <h3 className="font-display font-semibold mb-3">Practice Quizzes</h3>
              <div className="space-y-2">
                <div className="p-3 rounded-lg bg-accent/50 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Mid-term Quiz</p>
                    <p className="text-xs text-muted-foreground">20 questions</p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => navigate('/quiz/quiz1')}>Take Quiz</Button>
                </div>
                <div className="p-3 rounded-lg bg-accent/50 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">Final Quiz</p>
                    <p className="text-xs text-muted-foreground">30 questions</p>
                  </div>
                  <Button size="sm" variant="outline" onClick={() => navigate('/quiz/quiz2')}>Take Quiz</Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
