import { useState } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search, Bookmark, BookmarkCheck, Play, Video, Sparkles, Loader2, Brain, ClipboardList } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { streamChat } from '@/lib/streamChat';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import ReactMarkdown from 'react-markdown';

interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
  category: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
}

const CURATED_VIDEOS: VideoItem[] = [
  { id: 'RBSGKlAvoiM', title: 'Data Structures Easy to Advanced', thumbnail: 'https://img.youtube.com/vi/RBSGKlAvoiM/mqdefault.jpg', channel: 'freeCodeCamp', category: 'DSA', difficulty: 'Beginner' },
  { id: 'pkYVOmU3MgA', title: 'Linked List Data Structure', thumbnail: 'https://img.youtube.com/vi/pkYVOmU3MgA/mqdefault.jpg', channel: 'CS Dojo', category: 'DSA', difficulty: 'Beginner' },
  { id: 'HXV3zeQKqGY', title: 'Introduction to React.js', thumbnail: 'https://img.youtube.com/vi/HXV3zeQKqGY/mqdefault.jpg', channel: 'Traversy Media', category: 'React', difficulty: 'Beginner' },
  { id: 'PkZNo7MFNFg', title: 'JavaScript Full Course', thumbnail: 'https://img.youtube.com/vi/PkZNo7MFNFg/mqdefault.jpg', channel: 'Bro Code', category: 'JavaScript', difficulty: 'Beginner' },
  { id: 'rfscVS0vtbw', title: 'C Programming Full Course', thumbnail: 'https://img.youtube.com/vi/rfscVS0vtbw/mqdefault.jpg', channel: 'freeCodeCamp', category: 'C', difficulty: 'Beginner' },
  { id: 'eIrMbAQSU34', title: 'Java Tutorial for Beginners', thumbnail: 'https://img.youtube.com/vi/eIrMbAQSU34/mqdefault.jpg', channel: 'Programming with Mosh', category: 'Java', difficulty: 'Beginner' },
  { id: 'kqtD5dpn9C8', title: 'Database Design Full Course', thumbnail: 'https://img.youtube.com/vi/kqtD5dpn9C8/mqdefault.jpg', channel: 'freeCodeCamp', category: 'Database', difficulty: 'Intermediate' },
  { id: 'bMnMzNGHV4E', title: 'Python Full Course', thumbnail: 'https://img.youtube.com/vi/bMnMzNGHV4E/mqdefault.jpg', channel: 'Bro Code', category: 'Python', difficulty: 'Beginner' },
  { id: 'grEKMHGYyns', title: 'Machine Learning Crash Course', thumbnail: 'https://img.youtube.com/vi/grEKMHGYyns/mqdefault.jpg', channel: 'Google Developers', category: 'AI/ML', difficulty: 'Intermediate' },
  { id: 'i_LwzRVP7bg', title: 'Advanced Data Structures', thumbnail: 'https://img.youtube.com/vi/i_LwzRVP7bg/mqdefault.jpg', channel: 'MIT OCW', category: 'DSA', difficulty: 'Advanced' },
  { id: 'pTnEG_WGd2Q', title: 'Operating System Full Course', thumbnail: 'https://img.youtube.com/vi/pTnEG_WGd2Q/mqdefault.jpg', channel: 'Gate Smashers', category: 'OS', difficulty: 'Intermediate' },
  { id: 'JY_oGjMuvR0', title: 'Computer Networks Full Course', thumbnail: 'https://img.youtube.com/vi/JY_oGjMuvR0/mqdefault.jpg', channel: 'Gate Smashers', category: 'CN', difficulty: 'Intermediate' },
];

const CATEGORIES = ['All', ...new Set(CURATED_VIDEOS.map(v => v.category))];
const DIFFICULTIES = ['All', 'Beginner', 'Intermediate', 'Advanced'];

export default function VideoLibraryPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [difficulty, setDifficulty] = useState('All');
  const [playing, setPlaying] = useState<string | null>(null);

  // AI features
  const [aiDialog, setAiDialog] = useState(false);
  const [aiContent, setAiContent] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiTitle, setAiTitle] = useState('');

  const { data: bookmarks = [] } = useQuery({
    queryKey: ['video-bookmarks', user?.id],
    queryFn: async () => {
      if (!user) return [];
      const { data } = await supabase.from('video_bookmarks').select('video_id').eq('user_id', user.id);
      return (data || []).map(b => b.video_id);
    },
    enabled: !!user,
  });

  const toggleBookmark = useMutation({
    mutationFn: async (video: VideoItem) => {
      if (!user) return;
      const isBookmarked = bookmarks.includes(video.id);
      if (isBookmarked) {
        await supabase.from('video_bookmarks').delete().eq('user_id', user.id).eq('video_id', video.id);
      } else {
        await supabase.from('video_bookmarks').insert({
          user_id: user.id, video_id: video.id, title: video.title,
          thumbnail: video.thumbnail, channel: video.channel,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['video-bookmarks'] });
      toast({ title: 'Bookmark updated' });
    },
  });

  const generateAISummary = async (video: VideoItem) => {
    setAiDialog(true);
    setAiTitle(`Summary: ${video.title}`);
    setAiContent('');
    setAiLoading(true);
    try {
      let result = '';
      await streamChat({
        messages: [{
          role: 'user',
          content: `Generate a concise educational summary for a video titled "${video.title}" from the channel "${video.channel}" in the category "${video.category}" (${video.difficulty} level). Include:
1. **Overview** - What this video covers
2. **Key Learning Points** (5-7 bullet points)
3. **Prerequisites** - What you should know before watching
4. **Related Topics** - What to study next
Use markdown formatting.`,
        }],
        onDelta: (chunk) => { result += chunk; setAiContent(result); },
        onDone: () => {},
      });
    } catch { setAiContent('Failed to generate summary.'); }
    setAiLoading(false);
  };

  const generateQuiz = async (video: VideoItem) => {
    setAiDialog(true);
    setAiTitle(`Quiz: ${video.title}`);
    setAiContent('');
    setAiLoading(true);
    try {
      let result = '';
      await streamChat({
        messages: [{
          role: 'user',
          content: `Generate 5 multiple-choice quiz questions for the topic "${video.title}" (${video.difficulty} level, category: ${video.category}). 
For each question provide:
- The question
- 4 options (A, B, C, D)
- The correct answer
- Brief explanation

Format in markdown with clear numbering.`,
        }],
        onDelta: (chunk) => { result += chunk; setAiContent(result); },
        onDone: () => {},
      });
    } catch { setAiContent('Failed to generate quiz.'); }
    setAiLoading(false);
  };

  const filtered = CURATED_VIDEOS.filter(v => {
    const matchSearch = v.title.toLowerCase().includes(search.toLowerCase()) || v.channel.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || v.category === category;
    const matchDiff = difficulty === 'All' || v.difficulty === difficulty;
    return matchSearch && matchCat && matchDiff;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <Video className="w-6 h-6 text-primary" /> Video Library
          </h1>
          <p className="text-muted-foreground text-sm">AI-enhanced educational video learning</p>
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search videos..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
          </div>
          <Select value={difficulty} onValueChange={setDifficulty}>
            <SelectTrigger className="w-40"><SelectValue placeholder="Difficulty" /></SelectTrigger>
            <SelectContent>
              {DIFFICULTIES.map(d => <SelectItem key={d} value={d}>{d}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>

        <div className="flex gap-1.5 flex-wrap">
          {CATEGORIES.map(c => (
            <Button key={c} size="sm" variant={category === c ? 'default' : 'outline'}
              className={category === c ? 'gradient-bg' : ''} onClick={() => setCategory(c)}>
              {c}
            </Button>
          ))}
        </div>

        {playing && (
          <Card className="glass-card overflow-hidden">
            <div className="aspect-video">
              <iframe
                src={`https://www.youtube.com/embed/${playing}?autoplay=1`}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </Card>
        )}

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(video => {
            const isBookmarked = bookmarks.includes(video.id);
            return (
              <Card key={video.id} className="glass-card overflow-hidden group hover:shadow-lg transition-all">
                <div className="relative aspect-video bg-muted cursor-pointer" onClick={() => setPlaying(video.id)}>
                  <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="w-10 h-10 text-white fill-white" />
                  </div>
                  <Badge className={`absolute top-2 right-2 text-[10px] ${
                    video.difficulty === 'Advanced' ? 'bg-destructive text-destructive-foreground' :
                    video.difficulty === 'Intermediate' ? 'bg-warning text-warning-foreground' :
                    'bg-primary text-primary-foreground'
                  }`}>
                    {video.difficulty}
                  </Badge>
                </div>
                <CardContent className="p-3 space-y-2">
                  <h3 className="font-medium text-sm line-clamp-2">{video.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{video.channel}</span>
                    <div className="flex items-center gap-1">
                      <Badge variant="secondary" className="text-[10px]">{video.category}</Badge>
                      <button onClick={(e) => { e.stopPropagation(); toggleBookmark.mutate(video); }}
                        className="text-muted-foreground hover:text-primary transition-colors">
                        {isBookmarked ? <BookmarkCheck className="w-4 h-4 text-primary" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                  <div className="flex gap-1">
                    <Button size="sm" variant="outline" className="flex-1 text-xs h-7 gap-1" onClick={() => generateAISummary(video)}>
                      <Sparkles className="w-3 h-3" /> Summary
                    </Button>
                    <Button size="sm" variant="outline" className="flex-1 text-xs h-7 gap-1" onClick={() => generateQuiz(video)}>
                      <ClipboardList className="w-3 h-3" /> Quiz
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* AI Dialog */}
        <Dialog open={aiDialog} onOpenChange={setAiDialog}>
          <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
            <DialogHeader>
              <DialogTitle className="flex items-center gap-2">
                <Brain className="w-5 h-5 text-primary" /> {aiTitle}
              </DialogTitle>
            </DialogHeader>
            {aiLoading && !aiContent ? (
              <div className="flex items-center gap-2 py-8 justify-center">
                <Loader2 className="w-5 h-5 animate-spin text-primary" />
                <span className="text-muted-foreground">Generating with AI...</span>
              </div>
            ) : (
              <div className="prose prose-sm max-w-none dark:prose-invert">
                <ReactMarkdown>{aiContent}</ReactMarkdown>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </DashboardLayout>
  );
}
