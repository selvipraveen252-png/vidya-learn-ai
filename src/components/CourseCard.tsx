import { Course } from '@/types';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { BookOpen, Users, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const gradients = [
  'from-teal-400 to-cyan-500',
  'from-violet-500 to-purple-600',
  'from-amber-400 to-orange-500',
  'from-rose-400 to-pink-500',
  'from-emerald-400 to-teal-500',
  'from-blue-400 to-indigo-500',
  'from-fuchsia-400 to-purple-500',
  'from-sky-400 to-blue-500',
];

export function CourseCard({ course, index = 0 }: { course: Course; index?: number }) {
  const navigate = useNavigate();
  const gradient = gradients[index % gradients.length];

  return (
    <div className="course-card cursor-pointer animate-fade-in group" onClick={() => navigate(`/courses/${course.id}`)}
      style={{ animationDelay: `${index * 0.07}s` }}>
      <div className={`h-36 bg-gradient-to-br ${gradient} flex items-center justify-center relative overflow-hidden`}>
        <div className="absolute inset-0 bg-black/10" />
        <div className="absolute -top-8 -right-8 w-24 h-24 bg-white/10 rounded-full" />
        <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-white/10 rounded-full" />
        <BookOpen className="w-10 h-10 text-white/90 relative z-10 group-hover:scale-110 transition-transform duration-300" />
        <Badge className="absolute top-3 right-3 bg-white/20 text-white border-0 backdrop-blur-sm text-xs z-10">
          {course.category}
        </Badge>
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-display font-semibold text-sm line-clamp-2 group-hover:text-primary transition-colors">{course.title}</h3>
        <p className="text-xs text-muted-foreground line-clamp-2">{course.description}</p>
        <div className="flex items-center gap-3 text-xs text-muted-foreground">
          <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {course.enrolledStudents}</span>
          <span className="flex items-center gap-1"><Star className="w-3 h-3 text-warning fill-warning" /> {course.rating}</span>
          <Badge variant="secondary" className="text-[10px] px-1.5 py-0">{course.department}</Badge>
        </div>
        <p className="text-xs text-muted-foreground">by {course.instructor}</p>
        {course.progress !== undefined && (
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs">
              <span className="text-muted-foreground">Progress</span>
              <span className="font-semibold text-primary">{course.progress}%</span>
            </div>
            <Progress value={course.progress} className="h-2" />
          </div>
        )}
      </div>
    </div>
  );
}
