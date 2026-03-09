import { useState, useCallback } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Play, RotateCcw, Sparkles, Terminal, Code2, Loader2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';

const LANGUAGES = [
  { id: 'python', label: 'Python', pistonId: 'python', version: '3.10.0', template: 'print("Hello, VidhyaAI!")' },
  { id: 'javascript', label: 'JavaScript', pistonId: 'javascript', version: '18.15.0', template: 'console.log("Hello, VidhyaAI!");' },
  { id: 'java', label: 'Java', pistonId: 'java', version: '15.0.2', template: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, VidhyaAI!");\n  }\n}' },
  { id: 'c', label: 'C', pistonId: 'c', version: '10.2.0', template: '#include <stdio.h>\nint main() {\n  printf("Hello, VidhyaAI!\\n");\n  return 0;\n}' },
  { id: 'cpp', label: 'C++', pistonId: 'c++', version: '10.2.0', template: '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Hello, VidhyaAI!" << endl;\n  return 0;\n}' },
];

export default function CodingLabPage() {
  const { user } = useAuth();
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState(LANGUAGES[0].template);
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [reviewing, setReviewing] = useState(false);
  const [review, setReview] = useState('');

  const lang = LANGUAGES.find(l => l.id === language)!;

  const handleLangChange = (val: string) => {
    setLanguage(val);
    const l = LANGUAGES.find(l => l.id === val)!;
    setCode(l.template);
    setOutput('');
    setReview('');
  };

  const runCode = useCallback(async () => {
    setRunning(true);
    setOutput('');
    try {
      const res = await fetch('https://emkc.org/api/v2/piston/execute', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          language: lang.pistonId,
          version: lang.version,
          files: [{ content: code }],
        }),
      });
      const data = await res.json();
      const out = data.run?.output || data.run?.stderr || 'No output';
      setOutput(out);

      // Save submission
      if (user) {
        await supabase.from('coding_submissions').insert({
          user_id: user.id,
          language: language,
          code,
          output: out,
          status: data.run?.code === 0 ? 'success' : 'error',
        });
      }
    } catch {
      setOutput('Error: Could not connect to code execution service.');
    }
    setRunning(false);
  }, [code, lang, language, user]);

  const aiReview = useCallback(async () => {
    setReviewing(true);
    setReview('');
    try {
      const { data, error } = await supabase.functions.invoke('chat', {
        body: {
          messages: [
            { role: 'user', content: `Review this ${lang.label} code. Give brief feedback on correctness, style, and suggestions:\n\n\`\`\`${lang.id}\n${code}\n\`\`\`` },
          ],
        },
      });
      if (error) throw error;
      // Non-streaming response
      const text = typeof data === 'string' ? data : data?.choices?.[0]?.message?.content || 'No review available.';
      setReview(text);
    } catch {
      toast({ title: 'AI Review failed', description: 'Try again later', variant: 'destructive' });
    }
    setReviewing(false);
  }, [code, lang]);

  return (
    <DashboardLayout>
      <div className="space-y-4 max-w-7xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold flex items-center gap-2">
              <Code2 className="w-6 h-6 text-primary" /> Coding Lab
            </h1>
            <p className="text-muted-foreground text-sm">Write, run, and get AI feedback on your code</p>
          </div>
          <div className="flex items-center gap-2">
            <Select value={language} onValueChange={handleLangChange}>
              <SelectTrigger className="w-36"><SelectValue /></SelectTrigger>
              <SelectContent>
                {LANGUAGES.map(l => <SelectItem key={l.id} value={l.id}>{l.label}</SelectItem>)}
              </SelectContent>
            </Select>
            <Button onClick={runCode} disabled={running} className="gradient-bg glow gap-2">
              {running ? <Loader2 className="w-4 h-4 animate-spin" /> : <Play className="w-4 h-4" />}
              Run
            </Button>
            <Button variant="outline" onClick={() => { setCode(lang.template); setOutput(''); setReview(''); }}>
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
          {/* Code Editor */}
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Code2 className="w-4 h-4" /> Editor — {lang.label}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <textarea
                value={code}
                onChange={e => setCode(e.target.value)}
                className="w-full h-80 bg-sidebar text-sidebar-foreground font-mono text-sm p-4 rounded-xl border border-sidebar-border focus:outline-none focus:ring-2 focus:ring-primary/30 resize-none"
                spellCheck={false}
              />
            </CardContent>
          </Card>

          {/* Output Console */}
          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Terminal className="w-4 h-4" /> Output
              </CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="w-full h-80 bg-sidebar text-sidebar-foreground font-mono text-sm p-4 rounded-xl border border-sidebar-border overflow-auto whitespace-pre-wrap">
                {output || 'Run your code to see output here...'}
              </pre>
            </CardContent>
          </Card>
        </div>

        {/* AI Review */}
        <Card className="glass-card">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" /> AI Code Review
            </CardTitle>
            <Button size="sm" variant="outline" onClick={aiReview} disabled={reviewing} className="gap-2">
              {reviewing ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
              Get AI Review
            </Button>
          </CardHeader>
          <CardContent>
            <div className="bg-accent/30 rounded-xl p-4 min-h-[80px] text-sm whitespace-pre-wrap">
              {review || 'Click "Get AI Review" after writing your code to receive feedback.'}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
