import { useState, useEffect } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { departments } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from '@/hooks/use-toast';
import { Camera, Save, Loader2 } from 'lucide-react';

export default function ProfilePage() {
  const { userRole, userName, profile, user, refreshProfile } = useAuth();
  const [saving, setSaving] = useState(false);
  const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    department: '',
    register_number: '',
    phone: '',
    bio: '',
  });

  useEffect(() => {
    if (profile) {
      setFormData({
        full_name: profile.full_name || '',
        email: profile.email || '',
        department: profile.department || '',
        register_number: profile.register_number || '',
        phone: (profile as any).phone || '',
        bio: (profile as any).bio || '',
      });
    }
  }, [profile]);

  const handleSave = async () => {
    if (!user) return;
    setSaving(true);
    const { error } = await supabase
      .from('profiles')
      .update({
        full_name: formData.full_name,
        department: formData.department,
        register_number: formData.register_number,
        phone: formData.phone,
        bio: formData.bio,
      } as any)
      .eq('id', user.id);

    setSaving(false);
    if (error) {
      toast({ title: 'Error', description: error.message, variant: 'destructive' });
    } else {
      await refreshProfile();
      toast({ title: 'Profile Updated', description: 'Your profile has been saved successfully.' });
    }
  };

  return (
    <DashboardLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <h1 className="font-display text-2xl font-bold">Profile Settings</h1>

        <div className="stat-card">
          <div className="flex items-center gap-5 mb-6">
            <div className="relative group">
              <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center text-primary-foreground text-3xl font-bold">
                {formData.full_name?.charAt(0)?.toUpperCase() || '?'}
              </div>
              <button className="absolute inset-0 rounded-2xl bg-foreground/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                <Camera className="w-5 h-5 text-primary-foreground" />
              </button>
            </div>
            <div>
              <h2 className="font-display font-bold text-lg">{formData.full_name || 'Your Name'}</h2>
              <p className="text-sm text-muted-foreground">{formData.email || user?.email}</p>
              <Badge className="mt-1.5 capitalize gradient-bg border-0 text-primary-foreground">{userRole}</Badge>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Full Name</Label>
              <Input value={formData.full_name} onChange={e => setFormData(p => ({ ...p, full_name: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Email</Label>
              <Input type="email" value={user?.email || ''} disabled className="opacity-60" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Department</Label>
              <Select value={formData.department} onValueChange={v => setFormData(p => ({ ...p, department: v }))}>
                <SelectTrigger><SelectValue placeholder="Select department" /></SelectTrigger>
                <SelectContent>
                  {departments.map(d => <SelectItem key={d.id} value={d.shortName}>{d.name}</SelectItem>)}
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Register Number</Label>
              <Input value={formData.register_number} onChange={e => setFormData(p => ({ ...p, register_number: e.target.value }))} />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Phone</Label>
              <Input value={formData.phone} onChange={e => setFormData(p => ({ ...p, phone: e.target.value }))} placeholder="+91 9876543210" />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Bio</Label>
              <Input value={formData.bio} onChange={e => setFormData(p => ({ ...p, bio: e.target.value }))} placeholder="Tell us about yourself" />
            </div>
          </div>

          <div className="flex items-center gap-3 mt-6">
            <Button className="gradient-bg border-0" onClick={handleSave} disabled={saving}>
              {saving ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Save className="w-4 h-4 mr-2" />}
              Save Changes
            </Button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
