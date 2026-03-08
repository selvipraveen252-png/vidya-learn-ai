import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Brain, Eye, EyeOff, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserRole } from '@/types';

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedRole);
    navigate(selectedRole === 'admin' ? '/admin-dashboard' : selectedRole === 'teacher' ? '/teacher-dashboard' : '/student-dashboard');
  };

  return (
    <div className="min-h-screen flex">
      <div className="hidden lg:flex lg:w-1/2 gradient-bg items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/3 translate-x-1/4" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/4" />
        <div className="absolute top-1/3 right-1/3 w-20 h-20 bg-white/10 rounded-full animate-float" />
        <div className="text-primary-foreground max-w-md relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-14 h-14 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/10">
              <Brain className="w-8 h-8" />
            </div>
            <div>
              <span className="font-display text-3xl font-bold">VidyaAI</span>
              <p className="text-sm opacity-60">Learn Smarter</p>
            </div>
          </div>
          <h1 className="font-display text-4xl font-bold mb-5 leading-tight">AI-Powered Learning for Engineering Excellence</h1>
          <p className="text-lg opacity-80 leading-relaxed">Personalized learning paths, smart recommendations, and real-time progress tracking.</p>
          <div className="flex gap-3 mt-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
              <p className="text-2xl font-display font-bold">1200+</p>
              <p className="text-xs opacity-60">Students</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
              <p className="text-2xl font-display font-bold">50+</p>
              <p className="text-xs opacity-60">Courses</p>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl px-4 py-3 border border-white/10">
              <p className="text-2xl font-display font-bold">95%</p>
              <p className="text-xs opacity-60">Success Rate</p>
            </div>
          </div>
        </div>
      </div>
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <div className="flex items-center gap-2 justify-center lg:justify-start mb-6 lg:hidden">
              <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center glow">
                <Brain className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-xl">VidyaAI</span>
            </div>
            <h2 className="font-display text-3xl font-bold">Welcome back</h2>
            <p className="text-muted-foreground mt-2">Sign in to continue your learning journey</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Role</Label>
              <div className="grid grid-cols-3 gap-2">
                {(['student', 'teacher', 'admin'] as UserRole[]).map(role => (
                  <Button type="button" key={role}
                    variant={selectedRole === role ? 'default' : 'outline'}
                    className={`capitalize transition-all ${selectedRole === role ? 'gradient-bg border-0 glow' : 'hover:border-primary/30'}`}
                    onClick={() => setSelectedRole(role)}>
                    {role}
                  </Button>
                ))}
              </div>
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</Label>
              <Input type="email" placeholder="you@vidya.ai" value={email} onChange={e => setEmail(e.target.value)} className="h-11" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Password</Label>
              <div className="relative">
                <Input type={showPassword ? 'text' : 'password'} placeholder="••••••••" value={password} onChange={e => setPassword(e.target.value)} className="h-11" />
                <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors" onClick={() => setShowPassword(!showPassword)}>
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>
            <Button type="submit" className="w-full h-11 gradient-bg border-0 font-semibold text-base glow">
              <Sparkles className="w-4 h-4 mr-2" /> Sign In
            </Button>
            <p className="text-center text-sm text-muted-foreground">
              Don't have an account? <a href="/register" className="text-primary font-semibold hover:underline">Sign up</a>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
