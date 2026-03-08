import { useState, useRef, useEffect } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import ReactMarkdown from 'react-markdown';
import {
  Brain, Send, Loader2, RotateCcw, Mic, MicOff,
  Code, CheckCircle, XCircle, Sparkles, User
} from 'lucide-react';

type Message = { role: 'user' | 'assistant'; content: string };

const topics = [
  { id: 'dsa', label: 'DSA', description: 'Data Structures & Algorithms' },
  { id: 'os', label: 'OS', description: 'Operating Systems' },
  { id: 'dbms', label: 'DBMS', description: 'Database Management' },
  { id: 'cn', label: 'CN', description: 'Computer Networks' },
  { id: 'ml', label: 'ML', description: 'Machine Learning' },
  { id: 'system-design', label: 'System Design', description: 'Architecture & Design' },
];

export default function AIInterviewPage() {
  const [selectedTopic, setSelectedTopic] = useState<string | null>(null);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [started, setStarted] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const startInterview = async (topicId: string) => {
    setSelectedTopic(topicId);
    setStarted(true);
    setMessages([]);
    setLoading(true);

    const topic = topics.find(t => t.id === topicId);
    await sendToAI([{
      role: 'user',
      content: `Start a technical interview on ${topic?.description}. Ask me one question at a time. Start with an easy warm-up question, then gradually increase difficulty. After I answer, evaluate my response (correct/partially correct/incorrect), explain the ideal answer briefly, then ask the next question. Keep track of my score.`
    }]);
  };

  const sendToAI = async (msgs: Message[]) => {
    setLoading(true);
    let assistantSoFar = '';

    try {
      const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;
      const resp = await fetch(CHAT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [
            { role: 'system', content: 'You are a technical interviewer for engineering students. Be encouraging but honest. Format responses with markdown. Use ✅ for correct, ⚠️ for partial, ❌ for incorrect evaluations.' },
            ...msgs.map(m => ({ role: m.role, content: m.content })),
          ],
        }),
      });

      if (!resp.ok || !resp.body) throw new Error('Failed');

      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });
        let idx;
        while ((idx = textBuffer.indexOf('\n')) !== -1) {
          let line = textBuffer.slice(0, idx);
          textBuffer = textBuffer.slice(idx + 1);
          if (line.endsWith('\r')) line = line.slice(0, -1);
          if (!line.startsWith('data: ')) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === '[DONE]') break;
          try {
            const parsed = JSON.parse(jsonStr);
            const c = parsed.choices?.[0]?.delta?.content;
            if (c) {
              assistantSoFar += c;
              setMessages(prev => {
                const last = prev[prev.length - 1];
                if (last?.role === 'assistant') {
                  return prev.map((m, i) => i === prev.length - 1 ? { ...m, content: assistantSoFar } : m);
                }
                return [...prev, { role: 'assistant', content: assistantSoFar }];
              });
            }
          } catch {
            textBuffer = line + '\n' + textBuffer;
            break;
          }
        }
      }
    } catch {
      setMessages(prev => [...prev, { role: 'assistant', content: 'Sorry, something went wrong. Try again!' }]);
    }
    setLoading(false);
  };

  const sendAnswer = async () => {
    if (!input.trim() || loading) return;
    const userMsg: Message = { role: 'user', content: input.trim() };
    const allMsgs = [...messages, userMsg];
    setMessages(allMsgs);
    setInput('');
    await sendToAI(allMsgs);
  };

  const resetInterview = () => {
    setStarted(false);
    setMessages([]);
    setSelectedTopic(null);
  };

  if (!started) {
    return (
      <DashboardLayout>
        <div className="max-w-4xl mx-auto space-y-6">
          <div className="text-center space-y-3">
            <div className="w-20 h-20 rounded-2xl gradient-bg flex items-center justify-center mx-auto glow">
              <Brain className="w-10 h-10 text-primary-foreground" />
            </div>
            <h1 className="font-display text-3xl font-bold">AI Interview Mode</h1>
            <p className="text-muted-foreground max-w-md mx-auto">Practice technical interviews with AI. Get real-time feedback and improve your problem-solving skills.</p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {topics.map(topic => (
              <div
                key={topic.id}
                onClick={() => startInterview(topic.id)}
                className="stat-card cursor-pointer text-center space-y-3 group"
              >
                <div className="w-12 h-12 rounded-xl gradient-bg flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                  <Code className="w-6 h-6 text-primary-foreground" />
                </div>
                <h3 className="font-display font-semibold">{topic.label}</h3>
                <p className="text-xs text-muted-foreground">{topic.description}</p>
                <Button size="sm" className="gradient-bg border-0">Start Interview</Button>
              </div>
            ))}
          </div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl gradient-bg flex items-center justify-center">
              <Brain className="w-5 h-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="font-display font-bold">AI Interview</h1>
              <p className="text-xs text-muted-foreground">{topics.find(t => t.id === selectedTopic)?.description}</p>
            </div>
          </div>
          <Button variant="outline" size="sm" onClick={resetInterview}>
            <RotateCcw className="w-3 h-3 mr-1" /> New Interview
          </Button>
        </div>

        <div className="stat-card min-h-[500px] flex flex-col">
          <div className="flex-1 overflow-y-auto space-y-4 p-4">
            {messages.map((msg, i) => (
              <div key={i} className={`flex gap-3 ${msg.role === 'user' ? 'justify-end' : ''}`}>
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0 mt-1">
                    <Brain className="w-4 h-4 text-primary" />
                  </div>
                )}
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  msg.role === 'user'
                    ? 'gradient-bg text-primary-foreground rounded-br-lg'
                    : 'bg-secondary rounded-bl-lg'
                }`}>
                  {msg.role === 'assistant' ? (
                    <div className="prose prose-sm max-w-none dark:prose-invert">
                      <ReactMarkdown>{msg.content}</ReactMarkdown>
                    </div>
                  ) : msg.content}
                </div>
                {msg.role === 'user' && (
                  <div className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center flex-shrink-0 mt-1">
                    <User className="w-4 h-4 text-primary-foreground" />
                  </div>
                )}
              </div>
            ))}
            {loading && messages[messages.length - 1]?.role !== 'assistant' && (
              <div className="flex gap-3">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center">
                  <Brain className="w-4 h-4 text-primary" />
                </div>
                <div className="bg-secondary rounded-2xl rounded-bl-lg px-4 py-3">
                  <div className="flex gap-1.5">
                    <div className="w-2 h-2 rounded-full bg-primary/40 animate-bounce" />
                    <div className="w-2 h-2 rounded-full bg-primary/40 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <div className="w-2 h-2 rounded-full bg-primary/40 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <div className="p-3 border-t border-border">
            <form onSubmit={e => { e.preventDefault(); sendAnswer(); }} className="flex gap-2">
              <Textarea
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Type your answer..."
                className="flex-1 min-h-[44px] max-h-[120px] resize-none"
                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendAnswer(); } }}
                disabled={loading}
              />
              <Button type="submit" size="icon" className="gradient-bg border-0 h-11 w-11 flex-shrink-0" disabled={loading || !input.trim()}>
                <Send className="w-4 h-4" />
              </Button>
            </form>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
