import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Award, BookOpen, Code2, Trophy, Star, Zap, Target } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { useQuery } from '@tanstack/react-query';

export default function PortfolioPage() {
  const { user, profile } = useAuth();

  const { data: enrollments = [] } = useQuery({
    queryKey: ['portfolio-enrollments', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data } = await supabase.from('enrollments').select('*, courses(title, category, thumbnail)').eq('student_id', user.id);
      return data || [];
    },
    enabled: !!user,
  });

  const { data: submissions = [] } = useQuery({
    queryKey: ['portfolio-submissions', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data } = await supabase.from('coding_submissions').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(10);
      return data || [];
    },
    enabled: !!user,
  });

  const { data: performance } = useQuery({
    queryKey: ['portfolio-performance', user?.id],
    queryFn: async () => {
      if (!user) return null;
      const { data } = await supabase.from('student_performance').select('*').eq('student_id', user.id).single();
      return data;
    },
    enabled: !!user,
  });

  const completedCourses = enrollments.filter((e: any) => e.progress >= 100);

  const stats = [
    { label: 'XP Points', value: profile?.xp || 0, icon: Zap, color: 'text-warning' },
    { label: 'Level', value: profile?.level || 1, icon: Star, color: 'text-primary' },
    { label: 'Courses Enrolled', value: enrollments.length, icon: BookOpen, color: 'text-info' },
    { label: 'Courses Completed', value: completedCourses.length, icon: Trophy, color: 'text-success' },
    { label: 'Code Submissions', value: submissions.length, icon: Code2, color: 'text-accent-foreground' },
    { label: 'Streak Days', value: profile?.streak_days || 0, icon: Target, color: 'text-destructive' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="w-20 h-20 rounded-full gradient-bg flex items-center justify-center mx-auto glow text-3xl font-bold text-primary-foreground">
            {profile?.full_name?.charAt(0) || '?'}
          </div>
          <h1 className="font-display text-2xl font-bold">{profile?.full_name || 'Student'}</h1>
          <p className="text-muted-foreground text-sm">{profile?.department || 'Engineering'} • Year {profile?.year || 1}</p>
          {performance && (
            <div className="flex justify-center gap-2">
              <Badge className="gradient-bg border-0">{performance.category}</Badge>
              <Badge variant="outline">{performance.thinking_profile}</Badge>
            </div>
          )}
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {stats.map(s => (
            <Card key={s.label} className="glass-card text-center p-4">
              <s.icon className={`w-6 h-6 mx-auto mb-1.5 ${s.color}`} />
              <p className="text-2xl font-bold">{s.value}</p>
              <p className="text-xs text-muted-foreground">{s.label}</p>
            </Card>
          ))}
        </div>

        {/* Completed Courses */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2"><Award className="w-5 h-5 text-primary" /> Completed Courses</CardTitle>
          </CardHeader>
          <CardContent>
            {completedCourses.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">Complete courses to earn certificates and build your portfolio!</p>
            ) : (
              <div className="grid sm:grid-cols-2 gap-3">
                {completedCourses.map((e: any) => (
                  <div key={e.id} className="flex items-center gap-3 p-3 rounded-xl bg-accent/20 border border-border/50">
                    <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                      <Trophy className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <p className="font-medium text-sm">{e.courses?.title}</p>
                      <p className="text-xs text-muted-foreground">{e.courses?.category}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Recent Code Submissions */}
        <Card className="glass-card">
          <CardHeader>
            <CardTitle className="text-base flex items-center gap-2"><Code2 className="w-5 h-5 text-primary" /> Recent Code Submissions</CardTitle>
          </CardHeader>
          <CardContent>
            {submissions.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">Submit code in the Coding Lab to build your coding portfolio!</p>
            ) : (
              <div className="space-y-2">
                {submissions.map((s: any) => (
                  <div key={s.id} className="flex items-center justify-between p-3 rounded-xl bg-accent/20 border border-border/50">
                    <div className="flex items-center gap-2">
                      <Badge variant="secondary" className="text-[10px] uppercase">{s.language}</Badge>
                      <span className="text-xs text-muted-foreground">{new Date(s.created_at).toLocaleDateString()}</span>
                    </div>
                    <Badge variant={s.status === 'success' ? 'default' : 'destructive'} className="text-[10px]">
                      {s.status}
                    </Badge>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
