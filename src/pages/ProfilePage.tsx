import { DashboardLayout } from '@/layouts/DashboardLayout';
import { useAuth } from '@/hooks/useAuth';
import { currentUser } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';

export default function ProfilePage() {
  const { userRole } = useAuth();

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="font-display text-2xl font-bold">Profile</h1>
        <div className="stat-card">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full gradient-bg flex items-center justify-center text-primary-foreground text-2xl font-bold">
              {currentUser.name.charAt(0)}
            </div>
            <div>
              <h2 className="font-display font-bold text-lg">{currentUser.name}</h2>
              <p className="text-sm text-muted-foreground">{currentUser.email}</p>
              <Badge className="mt-1 capitalize">{userRole}</Badge>
            </div>
          </div>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2"><Label>Full Name</Label><Input defaultValue={currentUser.name} /></div>
            <div className="space-y-2"><Label>Email</Label><Input defaultValue={currentUser.email} /></div>
            <div className="space-y-2"><Label>Department</Label><Input defaultValue={currentUser.department} /></div>
            <div className="space-y-2"><Label>Register Number</Label><Input defaultValue={currentUser.registerNumber} /></div>
          </div>
          <Button className="mt-6 gradient-bg border-0">Save Changes</Button>
        </div>
      </div>
    </DashboardLayout>
  );
}
