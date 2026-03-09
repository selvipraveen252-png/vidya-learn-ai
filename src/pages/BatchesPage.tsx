import { useState } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { Users, Plus, CheckCircle2, XCircle, Clock, Loader2, UserPlus } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

export default function BatchesPage() {
  const { user, userRole } = useAuth();
  const queryClient = useQueryClient();
  const isTeacher = userRole === 'teacher';

  // Teacher: fetch own batches. Student: fetch all batches.
  const { data: batches = [], isLoading } = useQuery({
    queryKey: ['batches', user?.id, userRole],
    queryFn: async () => {
      if (!user) return [];
      if (isTeacher) {
        const { data } = await supabase.from('teacher_batches').select('*').eq('teacher_id', user.id).order('created_at', { ascending: false });
        return data || [];
      }
      const { data } = await supabase.from('teacher_batches').select('*').order('created_at', { ascending: false });
      return data || [];
    },
    enabled: !!user,
  });

  // Requests for teacher or student
  const { data: requests = [] } = useQuery({
    queryKey: ['batch-requests', user?.id, userRole],
    queryFn: async () => {
      if (!user) return [];
      if (isTeacher) {
        const batchIds = batches.map((b: any) => b.id);
        if (batchIds.length === 0) return [];
        const { data } = await supabase.from('batch_requests').select('*, profiles!batch_requests_student_id_fkey(full_name, email, department)').in('batch_id', batchIds).order('created_at', { ascending: false });
        return data || [];
      }
      const { data } = await supabase.from('batch_requests').select('*').eq('student_id', user.id);
      return data || [];
    },
    enabled: !!user && batches.length >= 0,
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold flex items-center gap-2">
              <Users className="w-6 h-6 text-primary" /> {isTeacher ? 'My Batches' : 'Teacher Batches'}
            </h1>
            <p className="text-muted-foreground text-sm">
              {isTeacher ? 'Manage your student batches and requests' : 'Request to join a teacher batch'}
            </p>
          </div>
          {isTeacher && <CreateBatchDialog />}
        </div>

        {isLoading ? (
          <div className="flex justify-center py-12"><Loader2 className="w-6 h-6 animate-spin text-primary" /></div>
        ) : batches.length === 0 ? (
          <Card className="glass-card p-8 text-center">
            <Users className="w-10 h-10 text-muted-foreground mx-auto mb-3" />
            <p className="text-muted-foreground">{isTeacher ? 'Create your first batch to start managing students.' : 'No batches available yet.'}</p>
          </Card>
        ) : (
          <div className="grid md:grid-cols-2 gap-4">
            {batches.map((batch: any) => {
              const batchRequests = requests.filter((r: any) => r.batch_id === batch.id);
              const approved = batchRequests.filter((r: any) => r.status === 'approved').length;
              const studentRequest = !isTeacher ? batchRequests.find((r: any) => r.student_id === user?.id) : null;

              return (
                <Card key={batch.id} className="glass-card">
                  <CardHeader className="pb-2">
                    <div className="flex items-center justify-between">
                      <CardTitle className="text-base">{batch.name}</CardTitle>
                      <Badge variant="secondary">{approved}/{batch.max_students} students</Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {batch.description && <p className="text-sm text-muted-foreground">{batch.description}</p>}

                    {isTeacher ? (
                      /* Teacher: show pending requests */
                      <div className="space-y-2">
                        {batchRequests.filter((r: any) => r.status === 'pending').length > 0 && (
                          <p className="text-xs font-semibold text-muted-foreground uppercase">Pending Requests</p>
                        )}
                        {batchRequests.filter((r: any) => r.status === 'pending').map((req: any) => (
                          <RequestRow key={req.id} req={req} />
                        ))}
                      </div>
                    ) : (
                      /* Student: join button */
                      <StudentJoinButton batchId={batch.id} existingRequest={studentRequest} />
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}

function CreateBatchDialog() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [maxStudents, setMaxStudents] = useState(30);
  const [open, setOpen] = useState(false);

  const create = useMutation({
    mutationFn: async () => {
      if (!user || !name.trim()) return;
      const { error } = await supabase.from('teacher_batches').insert({
        teacher_id: user.id,
        name: name.trim(),
        description,
        max_students: maxStudents,
      });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['batches'] });
      toast({ title: 'Batch created!' });
      setOpen(false);
      setName('');
      setDescription('');
    },
    onError: () => toast({ title: 'Failed to create batch', variant: 'destructive' }),
  });

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="gradient-bg glow gap-2"><Plus className="w-4 h-4" /> New Batch</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader><DialogTitle>Create New Batch</DialogTitle></DialogHeader>
        <div className="space-y-4">
          <div><Label>Batch Name</Label><Input value={name} onChange={e => setName(e.target.value)} placeholder="e.g. Batch A - DSA" /></div>
          <div><Label>Description</Label><Input value={description} onChange={e => setDescription(e.target.value)} placeholder="Brief description" /></div>
          <div><Label>Max Students</Label><Input type="number" value={maxStudents} onChange={e => setMaxStudents(+e.target.value)} /></div>
          <Button onClick={() => create.mutate()} disabled={create.isPending} className="w-full gradient-bg">
            {create.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null} Create Batch
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function RequestRow({ req }: { req: any }) {
  const queryClient = useQueryClient();
  const update = useMutation({
    mutationFn: async (status: string) => {
      await supabase.from('batch_requests').update({ status }).eq('id', req.id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['batch-requests'] });
      toast({ title: 'Request updated' });
    },
  });

  return (
    <div className="flex items-center justify-between p-2 rounded-lg bg-accent/20 border border-border/50">
      <div>
        <p className="text-sm font-medium">{req.profiles?.full_name || 'Student'}</p>
        <p className="text-xs text-muted-foreground">{req.profiles?.department}</p>
      </div>
      <div className="flex gap-1">
        <Button size="sm" variant="ghost" className="text-green-600 hover:text-green-700 hover:bg-green-50"
          onClick={() => update.mutate('approved')} disabled={update.isPending}>
          <CheckCircle2 className="w-4 h-4" />
        </Button>
        <Button size="sm" variant="ghost" className="text-destructive hover:bg-destructive/10"
          onClick={() => update.mutate('rejected')} disabled={update.isPending}>
          <XCircle className="w-4 h-4" />
        </Button>
      </div>
    </div>
  );
}

function StudentJoinButton({ batchId, existingRequest }: { batchId: string; existingRequest: any }) {
  const { user } = useAuth();
  const queryClient = useQueryClient();

  const join = useMutation({
    mutationFn: async () => {
      if (!user) return;
      const { error } = await supabase.from('batch_requests').insert({ batch_id: batchId, student_id: user.id });
      if (error) throw error;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['batch-requests'] });
      toast({ title: 'Join request sent!' });
    },
    onError: () => toast({ title: 'Failed to send request', variant: 'destructive' }),
  });

  if (existingRequest) {
    const statusMap: Record<string, { icon: any; label: string; cls: string }> = {
      pending: { icon: Clock, label: 'Pending', cls: 'text-warning' },
      approved: { icon: CheckCircle2, label: 'Approved', cls: 'text-success' },
      rejected: { icon: XCircle, label: 'Rejected', cls: 'text-destructive' },
    };
    const s = statusMap[existingRequest.status];
    return (
      <Badge variant="outline" className={`gap-1 ${s.cls}`}>
        <s.icon className="w-3 h-3" /> {s.label}
      </Badge>
    );
  }

  return (
    <Button size="sm" variant="outline" onClick={() => join.mutate()} disabled={join.isPending} className="gap-1">
      <UserPlus className="w-3.5 h-3.5" /> Request to Join
    </Button>
  );
}
