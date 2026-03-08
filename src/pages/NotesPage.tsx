import { useState } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { toast } from '@/hooks/use-toast';
import { Plus, Search, StickyNote, Sparkles, Loader2, Trash2, BookOpen } from 'lucide-react';

interface Note {
  id: string;
  title: string;
  content: string;
  courseName: string;
  createdAt: string;
  flashcards?: { front: string; back: string }[];
}

const sampleNotes: Note[] = [
  { id: '1', title: 'Arrays vs Linked Lists', content: '## Key Differences\n- Arrays: contiguous memory, O(1) access\n- Linked Lists: non-contiguous, O(1) insertion\n- Arrays better for random access\n- Linked lists better for frequent insertions', courseName: 'DSA', createdAt: '2026-03-07' },
  { id: '2', title: 'Process Scheduling Algorithms', content: '## Scheduling Types\n- FCFS: Simple, convoy effect\n- SJF: Optimal avg wait, starvation possible\n- Round Robin: Fair, uses time quantum\n- Priority: Can cause starvation, use aging', courseName: 'OS', createdAt: '2026-03-06' },
  { id: '3', title: 'TCP vs UDP', content: '## Comparison\n- TCP: Connection-oriented, reliable, slower\n- UDP: Connectionless, unreliable, faster\n- TCP for web, email; UDP for streaming, gaming', courseName: 'CN', createdAt: '2026-03-05' },
];

export default function NotesPage() {
  const [notes, setNotes] = useState<Note[]>(sampleNotes);
  const [search, setSearch] = useState('');
  const [editing, setEditing] = useState<Note | null>(null);
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [generating, setGenerating] = useState<string | null>(null);

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  );

  const addNote = () => {
    const note: Note = {
      id: `n${Date.now()}`,
      title: 'Untitled Note',
      content: '',
      courseName: 'General',
      createdAt: new Date().toISOString().split('T')[0],
    };
    setNotes(prev => [note, ...prev]);
    setEditing(note);
    setNewTitle(note.title);
    setNewContent(note.content);
  };

  const saveNote = () => {
    if (!editing) return;
    setNotes(prev => prev.map(n => n.id === editing.id ? { ...n, title: newTitle, content: newContent } : n));
    setEditing(null);
    toast({ title: 'Note saved!' });
  };

  const deleteNote = (id: string) => {
    setNotes(prev => prev.filter(n => n.id !== id));
    if (editing?.id === id) setEditing(null);
    toast({ title: 'Note deleted' });
  };

  const generateFlashcards = async (note: Note) => {
    setGenerating(note.id);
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
            content: `Convert these notes into 4-5 flashcards. Return ONLY valid JSON array like [{"front":"question","back":"answer"}]. Notes: ${note.content}`
          }],
        }),
      });

      if (!resp.ok || !resp.body) throw new Error('Failed');
      const reader = resp.body.getReader();
      const decoder = new TextDecoder();
      let textBuffer = '';
      let fullContent = '';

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
            if (c) fullContent += c;
          } catch {}
        }
      }

      // Extract JSON from response
      const jsonMatch = fullContent.match(/\[[\s\S]*\]/);
      if (jsonMatch) {
        const flashcards = JSON.parse(jsonMatch[0]);
        setNotes(prev => prev.map(n => n.id === note.id ? { ...n, flashcards } : n));
        toast({ title: '✨ Flashcards Generated!', description: `${flashcards.length} flashcards created` });
      }
    } catch {
      toast({ title: 'Error', description: 'Could not generate flashcards', variant: 'destructive' });
    }
    setGenerating(null);
  };

  return (
    <DashboardLayout>
      <div className="max-w-6xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-display text-2xl font-bold">Smart Notes</h1>
            <p className="text-muted-foreground text-sm">Take notes, summarize with AI, create flashcards</p>
          </div>
          <Button className="gradient-bg border-0" onClick={addNote}>
            <Plus className="w-4 h-4 mr-1" /> New Note
          </Button>
        </div>

        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input placeholder="Search notes..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
        </div>

        <div className="grid lg:grid-cols-3 gap-4">
          {/* Notes list */}
          <div className="space-y-3">
            {filtered.map(note => (
              <div
                key={note.id}
                onClick={() => { setEditing(note); setNewTitle(note.title); setNewContent(note.content); }}
                className={`stat-card cursor-pointer ${editing?.id === note.id ? 'border-primary/40' : ''}`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm truncate">{note.title}</h4>
                    <div className="flex items-center gap-2 mt-1">
                      <Badge variant="secondary" className="text-[10px]">{note.courseName}</Badge>
                      <span className="text-[10px] text-muted-foreground">{note.createdAt}</span>
                    </div>
                  </div>
                  <Button size="icon" variant="ghost" className="h-7 w-7 text-destructive" onClick={e => { e.stopPropagation(); deleteNote(note.id); }}>
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground mt-2 line-clamp-2">{note.content}</p>
                {note.flashcards && (
                  <Badge className="mt-2 text-[10px] gradient-bg border-0 text-primary-foreground">
                    {note.flashcards.length} flashcards
                  </Badge>
                )}
              </div>
            ))}
            {filtered.length === 0 && (
              <div className="text-center py-12">
                <StickyNote className="w-12 h-12 text-muted-foreground mx-auto mb-3" />
                <p className="text-muted-foreground text-sm">No notes yet</p>
              </div>
            )}
          </div>

          {/* Editor */}
          <div className="lg:col-span-2 space-y-4">
            {editing ? (
              <>
                <div className="stat-card space-y-4">
                  <Input
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    className="font-display font-bold text-lg border-0 px-0 focus-visible:ring-0"
                    placeholder="Note title..."
                  />
                  <Textarea
                    value={newContent}
                    onChange={e => setNewContent(e.target.value)}
                    placeholder="Write your notes here... (supports markdown)"
                    className="min-h-[300px] text-sm"
                  />
                  <div className="flex gap-2">
                    <Button className="gradient-bg border-0" onClick={saveNote}>Save Note</Button>
                    <Button variant="outline" onClick={() => generateFlashcards(editing)} disabled={generating === editing.id}>
                      {generating === editing.id ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Sparkles className="w-4 h-4 mr-1" />}
                      Generate Flashcards
                    </Button>
                  </div>
                </div>

                {/* Flashcards */}
                {editing && notes.find(n => n.id === editing.id)?.flashcards && (
                  <div className="stat-card">
                    <h3 className="font-display font-semibold mb-3 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-primary" /> Flashcards
                    </h3>
                    <div className="grid sm:grid-cols-2 gap-3">
                      {notes.find(n => n.id === editing.id)!.flashcards!.map((fc, i) => (
                        <FlashcardItem key={i} front={fc.front} back={fc.back} />
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="stat-card flex items-center justify-center h-[400px]">
                <div className="text-center space-y-3">
                  <StickyNote className="w-16 h-16 text-muted-foreground mx-auto" />
                  <p className="text-muted-foreground">Select a note or create a new one</p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

function FlashcardItem({ front, back }: { front: string; back: string }) {
  const [flipped, setFlipped] = useState(false);
  return (
    <div
      onClick={() => setFlipped(!flipped)}
      className={`p-4 rounded-xl border cursor-pointer transition-all min-h-[100px] flex items-center justify-center text-center text-sm ${
        flipped ? 'bg-primary/5 border-primary/30' : 'bg-card border-border hover:border-primary/20'
      }`}
    >
      <div>
        <p className="text-[10px] uppercase tracking-wider text-muted-foreground mb-2">{flipped ? 'Answer' : 'Question'}</p>
        <p className="font-medium">{flipped ? back : front}</p>
      </div>
    </div>
  );
}
