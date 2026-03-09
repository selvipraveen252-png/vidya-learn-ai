import { useState, useCallback } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Play, RotateCcw, Sparkles, Terminal, Code2, Loader2, Bug, Lightbulb, Wand2 } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { streamChat } from '@/lib/streamChat';
import ReactMarkdown from 'react-markdown';

const LANGUAGES = [
  { id: 'python', label: 'Python', pistonId: 'python', version: '3.10.0', template: 'print("Hello, VidhyaAI!")' },
  { id: 'javascript', label: 'JavaScript', pistonId: 'javascript', version: '18.15.0', template: 'console.log("Hello, VidhyaAI!");' },
  { id: 'java', label: 'Java', pistonId: 'java', version: '15.0.2', template: 'public class Main {\n  public static void main(String[] args) {\n    System.out.println("Hello, VidhyaAI!");\n  }\n}' },
  { id: 'c', label: 'C', pistonId: 'c', version: '10.2.0', template: '#include <stdio.h>\nint main() {\n  printf("Hello, VidhyaAI!\\n");\n  return 0;\n}' },
  { id: 'cpp', label: 'C++', pistonId: 'c++', version: '10.2.0', template: '#include <iostream>\nusing namespace std;\nint main() {\n  cout << "Hello, VidhyaAI!" << endl;\n  return 0;\n}' },
];

type AIMode = 'review' | 'explain' | 'fix' | 'optimize';

export default function CodingLabPage() {
  const { user } = useAuth();
  const [language, setLanguage] = useState('python');
  const [code, setCode] = useState(LANGUAGES[0].template);
  const [output, setOutput] = useState('');
  const [running, setRunning] = useState(false);
  const [aiLoading, setAiLoading] = useState(false);
  const [aiResult, setAiResult] = useState('');
  const [aiMode, setAiMode] = useState<AIMode>('review');

  const lang = LANGUAGES.find(l => l.id === language)!;

  const handleLangChange = (val: string) => {
    setLanguage(val);
    const l = LANGUAGES.find(l => l.id === val)!;
    setCode(l.template);
    setOutput('');
    setAiResult('');
  };

  const runCode = useCallback(async () => {
    setRunning(true);
    setOutput('Running...');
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

      if (user) {
        await supabase.from('coding_submissions').insert({
          user_id: user.id,
          language,
          code,
          output: out,
          status: data.run?.code === 0 ? 'success' : 'error',
        });
      }
    } catch {
      setOutput('Error: Could not connect to code execution service. Please try again.');
    }
    setRunning(false);
  }, [code, lang, language, user]);

  const aiAction = useCallback(async (mode: AIMode) => {
    setAiLoading(true);
    setAiResult('');
    setAiMode(mode);

    const prompts: Record<AIMode, string> = {
      review: `Review this ${lang.label} code. Give brief feedback on correctness, style, and suggestions:\n\n\`\`\`${lang.id}\n${code}\n\`\`\``,
      explain: `Explain this ${lang.label} code line by line in simple terms. What does each part do?\n\n\`\`\`${lang.id}\n${code}\n\`\`\``,
      fix: `This ${lang.label} code has errors or issues. Find bugs, fix them, and show the corrected code with explanation:\n\n\`\`\`${lang.id}\n${code}\n\`\`\`${output ? `\n\nOutput/Error:\n\`\`\`\n${output}\n\`\`\`` : ''}`,
      optimize: `Optimize this ${lang.label} code for better performance, readability, and best practices. Show the improved version:\n\n\`\`\`${lang.id}\n${code}\n\`\`\``,
    };

    try {
      let result = '';
      await streamChat({
        messages: [{ role: 'user', content: prompts[mode] }],
        onDelta: (chunk) => {
          result += chunk;
          setAiResult(result);
        },
        onDone: () => {},
      });
    } catch {
      toast({ title: 'AI action failed', description: 'Try again later', variant: 'destructive' });
      setAiResult('Failed to get AI response. Please try again.');
    }
    setAiLoading(false);
  }, [code, lang, output]);

  const modeLabels: Record<AIMode, { label: string; icon: typeof Sparkles }> = {
    review: { label: 'Review', icon: Sparkles },
    explain: { label: 'Explain', icon: Lightbulb },
    fix: { label: 'Fix Errors', icon: Bug },
    optimize: { label: 'Optimize', icon: Wand2 },
  };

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
            <Button variant="outline" onClick={() => { setCode(lang.template); setOutput(''); setAiResult(''); }}>
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>

        <div className="grid lg:grid-cols-2 gap-4">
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

          <Card className="glass-card">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
                <Terminal className="w-4 h-4" /> Output
              </CardTitle>
            </CardHeader>
            <CardContent>
              <pre className="w-full h-80 bg-sidebar text-sidebar-foreground font-mono text-sm p-4 rounded-xl border border-sidebar-border overflow-auto whitespace-pre-wrap">
                {output || 'Click "Run" to execute your code...'}
              </pre>
            </CardContent>
          </Card>
        </div>

        {/* AI Assistant */}
        <Card className="glass-card">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-sm font-medium text-muted-foreground flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-primary" /> AI Coding Assistant
            </CardTitle>
            <div className="flex gap-2 flex-wrap">
              {(Object.keys(modeLabels) as AIMode[]).map(mode => {
                const { label, icon: Icon } = modeLabels[mode];
                return (
                  <Button
                    key={mode}
                    size="sm"
                    variant={aiMode === mode && aiResult ? 'default' : 'outline'}
                    onClick={() => aiAction(mode)}
                    disabled={aiLoading}
                    className="gap-1.5"
                  >
                    {aiLoading && aiMode === mode ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Icon className="w-3.5 h-3.5" />}
                    {label}
                  </Button>
                );
              })}
            </div>
          </CardHeader>
          <CardContent>
            <div className="bg-accent/30 rounded-xl p-4 min-h-[100px] text-sm overflow-auto max-h-[400px]">
              {aiResult ? (
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <ReactMarkdown>{aiResult}</ReactMarkdown>
                </div>
              ) : aiLoading ? (
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  <span>AI is analyzing your code...</span>
                </div>
              ) : (
                <span className="text-muted-foreground">Click any AI action above to get feedback on your code.</span>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  );
}
