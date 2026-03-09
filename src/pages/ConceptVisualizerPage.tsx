import { useState, useEffect, useRef, useCallback } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles, Eye, Loader2, Lightbulb, Code2, BookOpen } from 'lucide-react';
import { streamChat } from '@/lib/streamChat';
import ReactMarkdown from 'react-markdown';
import mermaid from 'mermaid';

mermaid.initialize({ startOnLoad: false, theme: 'dark', securityLevel: 'loose' });

const TOPICS = [
  'Binary Search Tree', 'Linked List', 'Stack & Queue', 'Sorting Algorithms',
  'Graph Traversal (BFS/DFS)', 'Recursion', 'Dynamic Programming', 'OOP Concepts',
  'TCP/IP Networking', 'CPU Scheduling', 'Memory Management', 'SQL Joins',
];

function MermaidDiagram({ chart }: { chart: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [svg, setSvg] = useState('');
  const [error, setError] = useState(false);

  useEffect(() => {
    const id = `mermaid-${Math.random().toString(36).slice(2)}`;
    mermaid.render(id, chart)
      .then(({ svg }) => { setSvg(svg); setError(false); })
      .catch(() => setError(true));
  }, [chart]);

  if (error) return null;
  return <div ref={ref} dangerouslySetInnerHTML={{ __html: svg }} className="my-4 flex justify-center [&_svg]:max-w-full" />;
}

export default function ConceptVisualizerPage() {
  const [topic, setTopic] = useState('');
  const [explanation, setExplanation] = useState('');
  const [mermaidCode, setMermaidCode] = useState('');
  const [codeExample, setCodeExample] = useState('');
  const [loading, setLoading] = useState(false);
  const [activeTab, setActiveTab] = useState<'explanation' | 'diagram' | 'code'>('explanation');

  const visualize = useCallback(async (t: string) => {
    const selected = t || topic;
    if (!selected.trim()) return;
    setTopic(selected);
    setLoading(true);
    setExplanation('');
    setMermaidCode('');
    setCodeExample('');
    setActiveTab('explanation');

    // Stream explanation
    try {
      let result = '';
      await streamChat({
        messages: [{
          role: 'user',
          content: `Explain the concept "${selected}" for engineering students. Include:
1. **Simple Explanation** - What it is in plain language
2. **Step-by-Step Working** - How it works with numbered steps
3. **Real-World Analogy** - A relatable real-world example
4. **Pseudocode** - Algorithm in pseudocode format
5. **Key Points** - Important takeaways

Use markdown formatting with headers, bullet points, and code blocks.`,
        }],
        onDelta: (chunk) => { result += chunk; setExplanation(result); },
        onDone: () => {},
      });
    } catch {
      setExplanation('Failed to generate explanation. Please try again.');
    }

    // Generate mermaid diagram
    try {
      let diagramResult = '';
      await streamChat({
        messages: [{
          role: 'user',
          content: `Generate a Mermaid.js diagram for the concept "${selected}". Return ONLY the mermaid code block without any explanation. Use flowchart TD or graph TD syntax. Keep it simple and educational. Example format:
\`\`\`mermaid
graph TD
    A[Start] --> B[Step 1]
    B --> C[Step 2]
\`\`\``,
        }],
        onDelta: (chunk) => { diagramResult += chunk; },
        onDone: () => {
          const match = diagramResult.match(/```mermaid\n([\s\S]*?)```/);
          if (match) setMermaidCode(match[1].trim());
        },
      });
    } catch { /* diagram is optional */ }

    // Generate code example
    try {
      let codeResult = '';
      await streamChat({
        messages: [{
          role: 'user',
          content: `Write a clean, commented Python implementation of "${selected}". Include a main function that demonstrates the concept with example usage. Use markdown code blocks.`,
        }],
        onDelta: (chunk) => { codeResult += chunk; },
        onDone: () => { setCodeExample(codeResult); },
      });
    } catch { /* code is optional */ }

    setLoading(false);
  }, [topic]);

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        <div>
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <Eye className="w-6 h-6 text-primary" /> Concept Visualizer
          </h1>
          <p className="text-muted-foreground text-sm">AI-powered visual explanations with diagrams and code</p>
        </div>

        <div className="flex gap-2">
          <Input
            placeholder="Enter a concept (e.g. Binary Search Tree)"
            value={topic}
            onChange={e => setTopic(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && visualize('')}
            className="max-w-md"
          />
          <Button onClick={() => visualize('')} disabled={loading} className="gradient-bg glow gap-2">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Visualize
          </Button>
        </div>

        <div className="flex flex-wrap gap-2">
          {TOPICS.map(t => (
            <Button key={t} size="sm" variant="outline" onClick={() => visualize(t)}
              className="text-xs hover:bg-primary/10 hover:border-primary/30">
              <Lightbulb className="w-3 h-3 mr-1" /> {t}
            </Button>
          ))}
        </div>

        {(loading || explanation) && (
          <Card className="glass-card">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="text-base flex items-center gap-2">
                  <Eye className="w-5 h-5 text-primary" /> {topic}
                </CardTitle>
                <div className="flex gap-1">
                  <Button size="sm" variant={activeTab === 'explanation' ? 'default' : 'outline'}
                    onClick={() => setActiveTab('explanation')} className="text-xs gap-1">
                    <BookOpen className="w-3 h-3" /> Explain
                  </Button>
                  <Button size="sm" variant={activeTab === 'diagram' ? 'default' : 'outline'}
                    onClick={() => setActiveTab('diagram')} disabled={!mermaidCode} className="text-xs gap-1">
                    <Eye className="w-3 h-3" /> Diagram
                  </Button>
                  <Button size="sm" variant={activeTab === 'code' ? 'default' : 'outline'}
                    onClick={() => setActiveTab('code')} disabled={!codeExample} className="text-xs gap-1">
                    <Code2 className="w-3 h-3" /> Code
                  </Button>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {loading && !explanation ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-6 h-6 animate-spin text-primary mr-2" />
                  <span className="text-muted-foreground">Generating visual explanation...</span>
                </div>
              ) : activeTab === 'explanation' ? (
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <ReactMarkdown>{explanation}</ReactMarkdown>
                </div>
              ) : activeTab === 'diagram' && mermaidCode ? (
                <div className="overflow-auto">
                  <MermaidDiagram chart={mermaidCode} />
                </div>
              ) : activeTab === 'code' && codeExample ? (
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <ReactMarkdown>{codeExample}</ReactMarkdown>
                </div>
              ) : null}
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
