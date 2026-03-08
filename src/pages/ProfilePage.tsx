import { useState } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { useAuth } from '@/hooks/useAuth';
import { currentUser, departments } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { Camera, Save } from 'lucide-react';

export default function ProfilePage() {
  const { userRole } = useAuth();
  const [profile, setProfile] = useState({
    name: currentUser.name,
    email: currentUser.email,
    department: currentUser.department || '',
    registerNumber: currentUser.registerNumber || '',
    phone: '',
    bio: '',
  });
  const [saved, setSaved] = useState(false);

  const handleChange = (field: string, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
    toast({ title: 'Profile Updated', description: 'Your profile has been saved successfully.' });
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="font-display text-2xl font-bold">Profile Settings</h1>

        {/* Avatar section */}
        <div className="stat-card">
          <div className="flex items-center gap-5 mb-6">
            <div className="relative group">
              <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center text-primary-foreground text-3xl font-bold">
                {profile.name.charAt(0)}
              </div>
              <button className="absolute inset-0 rounded-2xl bg-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera className="w-5 h-5 text-primary-foreground" />
              </button>
            </div>
            <div>
              <h2 className="font-display font-bold text-lg">{profile.name}</h2>
              <p className="text-sm text-muted-foreground">{profile.email}</p>
              <Badge className="mt-1.5 capitalize gradient-bg border-0 text-primary-foreground">{userRole}</Badge>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full Name</Label>
              <Input value={profile.name} onChange={e => handleChange('name', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</Label>
              <Input type="email" value={profile.email} onChange={e => handleChange('email', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Department</Label>
              <Select value={profile.department} onValueChange={v => handleChange('department', v)}>
                <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                <SelectContent>
                  {departments.map(d => <SelectItem key={d.id} value={d.shortName}>{d.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Register Number</Label>
              <Input value={profile.registerNumber} onChange={e => handleChange('registerNumber', e.target.value)} />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone</Label>
              <Input value={profile.phone} onChange={e => handleChange('phone', e.target.value)} placeholder="+91 9876543210" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Bio</Label>
              <Input value={profile.bio} onChange={e => handleChange('bio', e.target.value)} placeholder="Tell us about yourself" />
            </div>
          </div>

          <div className="flex items-center gap-3 mt-6">
            <Button className="gradient-bg border-0" onClick={handleSave}>
              <Save className="w-4 h-4 mr-2" /> Save Changes
            </Button>
            {saved && <span className="text-sm text-success font-medium animate-fade-in">✓ Saved</span>}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
