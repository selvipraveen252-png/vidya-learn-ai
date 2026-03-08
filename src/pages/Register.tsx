import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { Brain } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { UserRole } from '@/types';

export default function Register() {
  const [selectedRole, setSelectedRole] = useState<UserRole>('student');
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    login(selectedRole);
    navigate(selectedRole === 'admin' ? '/admin-dashboard' : selectedRole === 'teacher' ? '/teacher-dashboard' : '/student-dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-8 bg-background">
      <div className="w-full max-w-md space-y-8">
        <div className="text-center">
          <div className="flex items-center gap-2 justify-center mb-4">
            <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-bold text-xl">VidyaAI</span>
          </div>
          <h2 className="font-display text-2xl font-bold">Create your account</h2>
          <p className="text-muted-foreground text-sm mt-1">Start your learning journey today</p>
        </div>
        <form onSubmit={handleRegister} className="space-y-4">
          <div className="space-y-2">
            <Label>Role</Label>
            <div className="grid grid-cols-3 gap-2">
              {(['student', 'teacher', 'admin'] as UserRole[]).map(role => (
                <Button type="button" key={role} variant={selectedRole === role ? 'default' : 'outline'}
                  className={`capitalize ${selectedRole === role ? 'gradient-bg border-0' : ''}`}
                  onClick={() => setSelectedRole(role)}>{role}</Button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-2"><Label>First Name</Label><Input placeholder="First name" /></div>
            <div className="space-y-2"><Label>Last Name</Label><Input placeholder="Last name" /></div>
          </div>
          <div className="space-y-2"><Label>Email</Label><Input type="email" placeholder="you@vidya.ai" /></div>
          <div className="space-y-2"><Label>Password</Label><Input type="password" placeholder="••••••••" /></div>
          <div className="space-y-2"><Label>Confirm Password</Label><Input type="password" placeholder="••••••••" /></div>
          <Button type="submit" className="w-full gradient-bg border-0">Create Account</Button>
          <p className="text-center text-sm text-muted-foreground">
            Already have an account? <a href="/login" className="text-primary font-medium hover:underline">Sign in</a>
          </p>
        </form>
      </div>
    </div>
  );
}
