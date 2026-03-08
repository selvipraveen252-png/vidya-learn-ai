import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { lessons as mockLessons, courses as mockCourses } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/hooks/use-toast';
import {
  ArrowLeft, ArrowRight, CheckCircle, PlayCircle, FileText,
  BookOpen, Clock, StickyNote, Sparkles, Send, Loader2
} from 'lucide-react';

function getYouTubeId(url: string): string | null {
  const match = url.match(/(?:youtube\.com\/(?:embed\/|watch\?v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
  return match?.[1] || null;
}

function isYouTubeUrl(url: string) {
  return url.includes('youtube.com') || url.includes('youtu.be');
}

// Sample video URLs for demo lessons
const sampleVideos: Record<string, string> = {
  'l1': 'https://www.youtube.com/embed/8hly31xKli0', // Arrays intro
  'l2': 'https://www.youtube.com/embed/R9PTBwOzceo', // Linked lists
  'l3': 'https://www.youtube.com/embed/wjI1WNcIntg', // Stacks & queues
  'l4': 'https://www.youtube.com/embed/oSWTXtMglKE', // Trees
  'l5': 'https://www.youtube.com/embed/tWVWeAqZ0WU', // Graph algorithms
};

export default function LessonPlayerPage() {
  const { courseId, lessonId } = useParams();
  const navigate = useNavigate();
  const [completed, setCompleted] = useState(false);
  const [notes, setNotes] = useState('');
  const [showNotes, setShowNotes] = useState(false);
  const [aiSummary, setAiSummary] = useState('');
  const [loadingSummary, setLoadingSummary] = useState(false);

  const course = mockCourses.find(c => c.id === courseId) || mockCourses[0];
  const allLessons = mockLessons;
  const currentIndex = allLessons.findIndex(l => l.id === lessonId);
  const lesson = currentIndex >= 0 ? allLessons[currentIndex] : allLessons[0];
  const prevLesson = currentIndex > 0 ? allLessons[currentIndex - 1] : null;
  const nextLesson = currentIndex < allLessons.length - 1 ? allLessons[currentIndex + 1] : null;

  const videoUrl = sampleVideos[lesson.id] || lesson.id;
  const progress = Math.round(((currentIndex + 1) / allLessons.length) * 100);

  const handleMarkComplete = () => {
    setCompleted(true);
    toast({ title: '🎉 Lesson Completed!', description: `${lesson.title} marked as complete` });
  };

  const handleGetSummary = async () => {
    setLoadingSummary(true);
    try {
      const CHAT_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/chat`;
      const resp = await fetch(CHAT_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY}`,
        },
        body: JSON.stringify({
          messages: [{
            role: 'user',
            content: `Give a concise summary (5-7 bullet points) of the topic "${lesson.title}" from the course "${course.title}". Focus on key concepts, formulas, and important points. Format with markdown bullet points.`
          }],
        }),
      });

      if (!resp.ok || !resp.body) throw new Error('Failed');
      
      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = '';
      let content = '';

      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        textBuffer += decoder.decode(value, { stream: true });
        let newlineIndex;
        while ((newlineIndex = textBuffer.indexOf('\n')) !== -1) {
          let line = textBuffer.slice(0, newlineIndex);
          textBuffer = textBuffer.slice(newlineIndex + 1);
          if (line.endsWith('\r')) line = line.slice(0, -1);
          if (!line.startsWith('data: ')) continue;
          const jsonStr = line.slice(6).trim();
          if (jsonStr === '[DONE]') break;
          try {
            const parsed = JSON.parse(jsonStr);
            const delta = parsed.choices?.[0]?.delta?.content;
            if (delta) {
              content += delta;
              setAiSummary(content);
            }
          } catch {}
        }
      }
    } catch {
      setAiSummary('Unable to generate summary. Please try again.');
    }
    setLoadingSummary(false);
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-4">
        {/* Header */}
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-3">
            <Button variant="ghost" size="sm" onClick={() => navigate(`/courses/${courseId}`)}>
              <ArrowLeft className="w-4 h-4 mr-1" /> Back
            </Button>
            <div>
              <p className="text-xs text-muted-foreground">{course.title}</p>
              <h1 className="font-display font-bold text-lg">{lesson.title}</h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="secondary" className="capitalize">{lesson.type}</Badge>
            <Badge variant="secondary"><Clock className="w-3 h-3 mr-1" />{lesson.duration}</Badge>
          </div>
        </div>

        {/* Progress bar */}
        <div className="flex items-center gap-3">
          <Progress value={progress} className="h-2 flex-1" />
          <span className="text-xs text-muted-foreground font-medium">{currentIndex + 1}/{allLessons.length}</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {/* Video Player */}
          <div className="lg:col-span-2 space-y-4">
            <div className="stat-card p-0 overflow-hidden">
              <div className="aspect-video bg-foreground/5">
                {lesson.type === 'video' ? (
                  <iframe
                    src={videoUrl}
                    className="w-full h-full"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    title={lesson.title}
                  />
                ) : lesson.type === 'reading' ? (
                  <div className="flex items-center justify-center h-full p-8">
                    <div className="text-center space-y-4">
                      <FileText className="w-16 h-16 text-primary mx-auto" />
                      <h3 className="font-display font-bold text-lg">{lesson.title}</h3>
                      <p className="text-muted-foreground text-sm max-w-md">This is a reading lesson. Content would be displayed here with formatted text, code blocks, and diagrams.</p>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center justify-center h-full">
                    <div className="text-center space-y-4">
                      <BookOpen className="w-16 h-16 text-primary mx-auto" />
                      <h3 className="font-display font-bold text-lg">Practice Quiz</h3>
                      <Button className="gradient-bg border-0" onClick={() => navigate(`/quiz/quiz1`)}>Take Quiz</Button>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center justify-between">
              <Button variant="outline" disabled={!prevLesson}
                onClick={() => prevLesson && navigate(`/courses/${courseId}/lesson/${prevLesson.id}`)}>
                <ArrowLeft className="w-4 h-4 mr-1" /> Previous
              </Button>
              <Button
                className={completed ? '' : 'gradient-bg border-0'}
                variant={completed ? 'secondary' : 'default'}
                onClick={handleMarkComplete}
                disabled={completed}
              >
                <CheckCircle className="w-4 h-4 mr-1" />
                {completed ? 'Completed ✓' : 'Mark Complete'}
              </Button>
              <Button disabled={!nextLesson}
                onClick={() => nextLesson && navigate(`/courses/${courseId}/lesson/${nextLesson.id}`)}>
                Next <ArrowRight className="w-4 h-4 ml-1" />
              </Button>
            </div>

            {/* AI Summary */}
            <div className="stat-card">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-display font-semibold flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-primary" /> AI Lesson Summary
                </h3>
                <Button size="sm" variant="outline" onClick={handleGetSummary} disabled={loadingSummary}>
                  {loadingSummary ? <Loader2 className="w-3 h-3 mr-1 animate-spin" /> : <Sparkles className="w-3 h-3 mr-1" />}
                  Generate
                </Button>
              </div>
              {aiSummary ? (
                <div className="prose prose-sm max-w-none text-sm text-muted-foreground whitespace-pre-wrap">
                  {aiSummary}
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Click "Generate" to get an AI-powered summary of this lesson.</p>
              )}
            </div>
          </div>

          {/* Sidebar: Notes + Lesson List */}
          <div className="space-y-4">
            {/* Notes */}
            <div className="stat-card">
              <h3 className="font-display font-semibold flex items-center gap-2 mb-3">
                <StickyNote className="w-4 h-4 text-warning" /> My Notes
              </h3>
              <Textarea
                placeholder="Take notes while watching..."
                value={notes}
                onChange={e => setNotes(e.target.value)}
                className="min-h-[120px] text-sm"
              />
              <Button size="sm" variant="outline" className="mt-2 w-full" onClick={() => toast({ title: 'Notes saved!' })}>
                Save Notes
              </Button>
            </div>

            {/* Lesson List */}
            <div className="stat-card">
              <h3 className="font-display font-semibold mb-3">Lessons</h3>
              <div className="space-y-1 max-h-[400px] overflow-y-auto">
                {allLessons.map((l, i) => (
                  <button
                    key={l.id}
                    onClick={() => navigate(`/courses/${courseId}/lesson/${l.id}`)}
                    className={`w-full flex items-center gap-2 p-2.5 rounded-lg text-left text-sm transition-all ${
                      l.id === lesson.id ? 'bg-primary/10 text-primary font-medium' :
                      l.completed ? 'text-muted-foreground' : 'hover:bg-accent'
                    }`}
                  >
                    <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs flex-shrink-0 ${
                      l.completed ? 'bg-success/20 text-success' :
                      l.id === lesson.id ? 'gradient-bg text-primary-foreground' : 'bg-secondary'
                    }`}>
                      {l.completed ? <CheckCircle className="w-3 h-3" /> : i + 1}
                    </span>
                    <span className="truncate flex-1">{l.title}</span>
                    <span className="text-[10px] text-muted-foreground">{l.duration}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
