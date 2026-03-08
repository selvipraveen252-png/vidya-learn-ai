import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Brain, Eye, EyeOff, Sparkles, Loader2, BookOpen, Zap, Trophy, GraduationCap } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';

const features = [
  { icon: Zap, title: 'AI-Powered Learning', desc: 'Personalized paths that adapt to your pace' },
  { icon: BookOpen, title: 'Smart Courses', desc: '50+ engineering courses with video lessons' },
  { icon: Trophy, title: 'Gamified Progress', desc: 'Earn XP, maintain streaks, climb leaderboards' },
  { icon: GraduationCap, title: 'AI Interview Prep', desc: 'Practice technical interviews with AI' },
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => setActiveFeature(p => (p + 1) % features.length), 3000);
    return () => clearInterval(interval);
  }, []);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      toast({ title: 'Error', description: 'Please fill in all fields', variant: 'destructive' });
      return;
    }
    setLoading(true);
    const { error } = await login(email, password);
    setLoading(false);
    if (error) {
      toast({ title: 'Login Failed', description: error, variant: 'destructive' });
    } else {
      navigate('/student-dashboard');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Interactive Feature Showcase */}
      <div className="hidden lg:flex lg:w-1/2 gradient-bg items-center justify-center p-12 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/3 translate-x-1/4 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/3 -translate-x-1/4" />
        <div className="absolute top-1/4 right-1/4 w-3 h-3 bg-white/30 rounded-full animate-ping" />
        <div className="absolute bottom-1/3 left-1/3 w-2 h-2 bg-white/20 rounded-full animate-ping" style={{ animationDelay: '1s' }} />
        <div className="absolute top-2/3 right-1/3 w-4 h-4 bg-white/10 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />

        <div className="text-primary-foreground max-w-md relative z-10">
          <div className="flex items-center gap-3 mb-10">
            <div className="w-16 h-16 rounded-2xl bg-white/15 backdrop-blur-sm flex items-center justify-center border border-white/10 shadow-lg">
              <Brain className="w-9 h-9" />
            </div>
            <div>
              <span className="font-display text-3xl font-bold tracking-tight">VidhyaAI</span>
              <p className="text-sm opacity-60 font-medium">Learn Smarter, Not Harder</p>
            </div>
          </div>

          <h1 className="font-display text-4xl font-bold mb-6 leading-tight">
            AI-Powered Learning for
            <span className="block text-white/90">Engineering Excellence</span>
          </h1>

          {/* Interactive Feature Cards */}
          <div className="space-y-3 mt-8">
            {features.map((feat, i) => {
              const Icon = feat.icon;
              const isActive = i === activeFeature;
              return (
                <button
                  key={i}
                  onClick={() => setActiveFeature(i)}
                  className={`w-full text-left flex items-center gap-4 p-4 rounded-xl transition-all duration-500 ${
                    isActive
                      ? 'bg-white/15 backdrop-blur-sm border border-white/20 shadow-lg scale-[1.02]'
                      : 'bg-white/5 border border-transparent hover:bg-white/10'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-lg flex items-center justify-center transition-all duration-500 ${
                    isActive ? 'bg-white/25 shadow-md' : 'bg-white/10'
                  }`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{feat.title}</p>
                    <p className={`text-xs transition-all duration-500 ${isActive ? 'opacity-90' : 'opacity-50'}`}>{feat.desc}</p>
                  </div>
                  {isActive && (
                    <div className="ml-auto w-2 h-2 rounded-full bg-white animate-pulse" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Stats bar */}
          <div className="flex gap-6 mt-8 pt-6 border-t border-white/10">
            <div>
              <p className="text-2xl font-bold">530+</p>
              <p className="text-xs opacity-60">Active Students</p>
            </div>
            <div>
              <p className="text-2xl font-bold">8</p>
              <p className="text-xs opacity-60">Courses</p>
            </div>
            <div>
              <p className="text-2xl font-bold">37</p>
              <p className="text-xs opacity-60">Faculty</p>
            </div>
            <div>
              <p className="text-2xl font-bold">4.7★</p>
              <p className="text-xs opacity-60">Avg Rating</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center p-8 bg-background">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center lg:text-left">
            <div className="flex items-center gap-2 justify-center lg:justify-start mb-6 lg:hidden">
              <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center glow">
                <Brain className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-display font-bold text-xl">VidhyaAI</span>
            </div>
            <h2 className="font-display text-3xl font-bold">Welcome back</h2>
            <p className="text-muted-foreground mt-2">Sign in to continue your learning journey</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</Label>
              <Input
                type="email"
                placeholder="you@vidhya.ai"
                value={email}
                onChange={e => setEmail(e.target.value)}
                className="h-12 text-base rounded-xl border-border/60 focus:border-primary transition-colors"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Password</Label>
              <div className="relative">
                <Input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  className="h-12 text-base rounded-xl border-border/60 focus:border-primary transition-colors"
                />
                <button
                  type="button"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors p-1 rounded-md hover:bg-secondary"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 gradient-bg border-0 font-semibold text-base glow rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-[1.01]"
              disabled={loading}
            >
              {loading ? <Loader2 className="w-5 h-5 mr-2 animate-spin" /> : <Sparkles className="w-5 h-5 mr-2" />}
              {loading ? 'Signing in...' : 'Sign In to VidhyaAI'}
            </Button>

            <div className="relative">
              <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-border/50" /></div>
              <div className="relative flex justify-center text-xs uppercase"><span className="bg-background px-3 text-muted-foreground">New here?</span></div>
            </div>

            <p className="text-center text-sm text-muted-foreground">
              Don't have an account?{' '}
              <Link to="/register" className="text-primary font-semibold hover:underline underline-offset-4 transition-colors">
                Create your free account →
              </Link>
            </p>
          </form>
        </div>
      </div>
    </div>
  );
}
