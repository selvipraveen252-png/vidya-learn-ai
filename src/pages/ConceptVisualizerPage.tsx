import { useState } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Sparkles, Eye, Loader2, Lightbulb } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import ReactMarkdown from 'react-markdown';

const TOPICS = [
  'Binary Search Tree', 'Linked List', 'Stack & Queue', 'Sorting Algorithms',
  'Graph Traversal (BFS/DFS)', 'Recursion', 'Dynamic Programming', 'OOP Concepts',
  'TCP/IP Networking', 'CPU Scheduling', 'Memory Management', 'SQL Joins',
];

export default function ConceptVisualizerPage() {
  const [topic, setTopic] = useState('');
  const [explanation, setExplanation] = useState('');
  const [loading, setLoading] = useState(false);

  const visualize = async (t: string) => {
    const selected = t || topic;
    if (!selected.trim()) return;
    setTopic(selected);
    setLoading(true);
    setExplanation('');

    try {
      const { data, error } = await supabase.functions.invoke('chat', {
        body: {
          messages: [
            {
              role: 'user',
              content: `Explain the concept "${selected}" in a visual, step-by-step way suitable for engineering students. Use ASCII art, diagrams, numbered steps, analogies, and examples. Format with markdown. Keep it concise but thorough.`,
            },
          ],
        },
      });
      if (error) throw error;
      const text = typeof data === 'string' ? data : data?.choices?.[0]?.message?.content || 'No explanation available.';
      setExplanation(text);
    } catch {
      setExplanation('Failed to generate visualization. Please try again.');
    }
    setLoading(false);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        <div>
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <Eye className="w-6 h-6 text-primary" /> Concept Visualizer
          </h1>
          <p className="text-muted-foreground text-sm">AI-powered visual explanations for complex topics</p>
        </div>

        <div className="flex gap-2">
          <Input placeholder="Enter a concept (e.g. Binary Search Tree)" value={topic} onChange={e => setTopic(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && visualize('')} className="max-w-md" />
          <Button onClick={() => visualize('')} disabled={loading} className="gradient-bg glow gap-2">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Sparkles className="w-4 h-4" />}
            Visualize
          </Button>
        </div>

        {/* Quick Topics */}
        <div className="flex flex-wrap gap-2">
          {TOPICS.map(t => (
            <Button key={t} size="sm" variant="outline" onClick={() => visualize(t)}
              className="text-xs hover:bg-primary/10 hover:border-primary/30">
              <Lightbulb className="w-3 h-3 mr-1" /> {t}
            </Button>
          ))}
        </div>

        {/* Explanation */}
        {(loading || explanation) && (
          <Card className="glass-card">
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2">
                <Eye className="w-5 h-5 text-primary" /> {topic}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {loading ? (
                <div className="flex items-center justify-center py-12">
                  <Loader2 className="w-6 h-6 animate-spin text-primary mr-2" />
                  <span className="text-muted-foreground">Generating visual explanation...</span>
                </div>
              ) : (
                <div className="prose prose-sm max-w-none dark:prose-invert">
                  <ReactMarkdown>{explanation}</ReactMarkdown>
                </div>
              )}
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}
