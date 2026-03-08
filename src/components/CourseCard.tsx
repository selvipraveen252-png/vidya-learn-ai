import { Course } from '@/types';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Users, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const gradients = [
  'from-blue-500 to-indigo-600',
  'from-emerald-500 to-teal-600',
  'from-orange-500 to-red-500',
  'from-purple-500 to-pink-500',
  'from-cyan-500 to-blue-500',
  'from-amber-500 to-orange-500',
  'from-rose-500 to-pink-600',
  'from-violet-500 to-purple-600',
];

export function CourseCard({ course, index = 0 }: { course: Course; index?: number }) {
  const navigate = useNavigate();
  const gradient = gradients[index % gradients.length];

  return (
    <div className="course-card cursor-pointer animate-fade-in" onClick={() => navigate(`/courses/${course.id}`)}
      style={{ animationDelay: `${index * 0.05}s` }}>
      <div className={`h-32 bg-gradient-to-br ${gradient} flex items-center justify-center relative`}>
        <BookOpen className="w-10 h-10 text-white/80" />
        <Badge className="absolute top-3 right-3 bg-white/20 text-white border-0 backdrop-blur-sm text-xs">
          {course.category}
        </Badge>
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-display font-semibold text-sm line-clamp-2">{course.title}</h3>
        <p className="text-xs text-muted-foreground line-clamp-2">{course.description}</p>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {course.enrolledStudents}</span>
          <span className="flex items-center gap-1"><Star className="w-3 h-3 text-warning" /> {course.rating}</span>
          <span>{course.department}</span>
        </div>
        <p className="text-xs text-muted-foreground">by {course.instructor}</p>
        {course.progress !== undefined && (
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-medium">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-1.5" />
          </div>
        )}
      </div>
    </div>
  );
}
