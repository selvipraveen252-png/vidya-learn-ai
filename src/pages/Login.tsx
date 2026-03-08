import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { Brain, Eye, EyeOff, Sparkles, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { toast } from '@/hooks/use-toast';
import heroImg1 from '@/assets/login-hero-1.jpg';
import heroImg2 from '@/assets/login-hero-2.jpg';
import heroImg3 from '@/assets/login-hero-3.jpg';

const slides = [
  { image: heroImg1, title: 'Learn Together', caption: 'Collaborate with peers in a smart AI-driven campus' },
  { image: heroImg2, title: 'AI-Powered Analytics', caption: 'Track progress with intelligent dashboards & insights' },
  { image: heroImg3, title: 'Engineering Excellence', caption: 'Books, code, circuits — everything you need to succeed' },
];

export default function Login() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const { login } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const interval = setInterval(() => setActiveSlide(p => (p + 1) % slides.length), 4000);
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
    if (error) {
      setLoading(false);
      toast({ title: 'Login Failed', description: error, variant: 'destructive' });
    } else {
      // Fetch profile to get role, then redirect
      const { data } = await supabase.from('profiles').select('role').eq('email', email).single();
      setLoading(false);
      const role = data?.role || 'student';
      const dashMap: Record<string, string> = {
        student: '/student-dashboard',
        teacher: '/teacher-dashboard',
        admin: '/admin-dashboard',
      };
      navigate(dashMap[role] || '/student-dashboard');
    }
  };

  return (
    <div className="min-h-screen flex">
      {/* Left Panel - Image Showcase */}
      <div className="hidden lg:flex lg:w-1/2 relative overflow-hidden">
        {/* Sliding images */}
        {slides.map((slide, i) => (
          <div
            key={i}
            className="absolute inset-0 transition-opacity duration-1000"
            style={{ opacity: i === activeSlide ? 1 : 0 }}
          >
            <img
              src={slide.image}
              alt={slide.title}
              className="w-full h-full object-cover"
            />
          </div>
        ))}

        {/* Dark gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-black/10 z-10" />

        {/* Content overlay */}
        <div className="absolute inset-0 z-20 flex flex-col justify-between p-10">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-white/15 backdrop-blur-md flex items-center justify-center border border-white/20 shadow-lg">
              <Brain className="w-7 h-7 text-white" />
            </div>
            <div>
              <span className="font-display text-2xl font-bold text-white tracking-tight">VidhyaAI</span>
              <p className="text-xs text-white/60 font-medium">Learn Smarter, Not Harder</p>
            </div>
          </div>

          {/* Caption area */}
          <div>
            {slides.map((slide, i) => (
              <div
                key={i}
                className="transition-all duration-700"
                style={{
                  opacity: i === activeSlide ? 1 : 0,
                  position: i === activeSlide ? 'relative' : 'absolute',
                  transform: i === activeSlide ? 'translateY(0)' : 'translateY(20px)',
                }}
              >
                {i === activeSlide && (
                  <>
                    <h2 className="font-display text-3xl font-bold text-white mb-2">{slide.title}</h2>
                    <p className="text-white/80 text-lg max-w-md">{slide.caption}</p>
                  </>
                )}
              </div>
            ))}

            {/* Slide indicators */}
            <div className="flex gap-2 mt-6">
              {slides.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setActiveSlide(i)}
                  className={`h-1.5 rounded-full transition-all duration-500 ${
                    i === activeSlide ? 'w-10 bg-white' : 'w-4 bg-white/40 hover:bg-white/60'
                  }`}
                />
              ))}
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
