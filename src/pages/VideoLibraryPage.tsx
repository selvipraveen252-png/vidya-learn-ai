import { useState } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Search, Bookmark, BookmarkCheck, Play, Video } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { supabase } from '@/integrations/supabase/client';
import { toast } from '@/hooks/use-toast';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';

interface VideoItem {
  id: string;
  title: string;
  thumbnail: string;
  channel: string;
  category: string;
}

// Curated educational videos
const CURATED_VIDEOS: VideoItem[] = [
  { id: 'dQw4w9WgXcQ', title: 'Introduction to Data Structures', thumbnail: 'https://img.youtube.com/vi/dQw4w9WgXcQ/mqdefault.jpg', channel: 'CS Fundamentals', category: 'DSA' },
  { id: 'bMnMzNGHV4E', title: 'Python Full Course for Beginners', thumbnail: 'https://img.youtube.com/vi/bMnMzNGHV4E/mqdefault.jpg', channel: 'Programming Hub', category: 'Python' },
  { id: 'PkZNo7MFNFg', title: 'JavaScript Tutorial', thumbnail: 'https://img.youtube.com/vi/PkZNo7MFNFg/mqdefault.jpg', channel: 'Web Dev', category: 'JavaScript' },
  { id: 'grEKMHGYyns', title: 'Machine Learning Crash Course', thumbnail: 'https://img.youtube.com/vi/grEKMHGYyns/mqdefault.jpg', channel: 'AI Academy', category: 'AI/ML' },
  { id: 'HXV3zeQKqGY', title: 'React.js for Beginners', thumbnail: 'https://img.youtube.com/vi/HXV3zeQKqGY/mqdefault.jpg', channel: 'Frontend Pro', category: 'React' },
  { id: 'rfscVS0vtbw', title: 'C Programming Full Course', thumbnail: 'https://img.youtube.com/vi/rfscVS0vtbw/mqdefault.jpg', channel: 'Systems Lab', category: 'C' },
  { id: 'eIrMbAQSU34', title: 'Java Tutorial for Beginners', thumbnail: 'https://img.youtube.com/vi/eIrMbAQSU34/mqdefault.jpg', channel: 'Java Hub', category: 'Java' },
  { id: 'kqtD5dpn9C8', title: 'Database Design Course', thumbnail: 'https://img.youtube.com/vi/kqtD5dpn9C8/mqdefault.jpg', channel: 'DB Academy', category: 'Database' },
];

const CATEGORIES = ['All', ...new Set(CURATED_VIDEOS.map(v => v.category))];

export default function VideoLibraryPage() {
  const { user } = useAuth();
  const queryClient = useQueryClient();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('All');
  const [playing, setPlaying] = useState<string | null>(null);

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
          user_id: user.id,
          video_id: video.id,
          title: video.title,
          thumbnail: video.thumbnail,
          channel: video.channel,
        });
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['video-bookmarks'] });
      toast({ title: 'Bookmark updated' });
    },
  });

  const filtered = CURATED_VIDEOS.filter(v => {
    const matchSearch = v.title.toLowerCase().includes(search.toLowerCase()) || v.channel.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === 'All' || v.category === category;
    return matchSearch && matchCat;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <Video className="w-6 h-6 text-primary" /> Video Library
          </h1>
          <p className="text-muted-foreground text-sm">Curated educational videos for your learning journey</p>
        </div>

        <div className="flex flex-wrap gap-3 items-center">
          <div className="relative flex-1 min-w-[200px] max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search videos..." value={search} onChange={e => setSearch(e.target.value)} className="pl-10" />
          </div>
          <div className="flex gap-1.5 flex-wrap">
            {CATEGORIES.map(c => (
              <Button key={c} size="sm" variant={category === c ? 'default' : 'outline'}
                className={category === c ? 'gradient-bg' : ''} onClick={() => setCategory(c)}>
                {c}
              </Button>
            ))}
          </div>
        </div>

        {/* Video Player */}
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

        {/* Video Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map(video => {
            const isBookmarked = bookmarks.includes(video.id);
            return (
              <Card key={video.id} className="glass-card overflow-hidden group hover:shadow-lg transition-all cursor-pointer">
                <div className="relative aspect-video bg-muted" onClick={() => setPlaying(video.id)}>
                  <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <Play className="w-10 h-10 text-white fill-white" />
                  </div>
                </div>
                <CardContent className="p-3 space-y-1.5">
                  <h3 className="font-medium text-sm line-clamp-2">{video.title}</h3>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">{video.channel}</span>
                    <div className="flex items-center gap-1.5">
                      <Badge variant="secondary" className="text-[10px]">{video.category}</Badge>
                      <button onClick={(e) => { e.stopPropagation(); toggleBookmark.mutate(video); }}
                        className="text-muted-foreground hover:text-primary transition-colors">
                        {isBookmarked ? <BookmarkCheck className="w-4 h-4 text-primary" /> : <Bookmark className="w-4 h-4" />}
                      </button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </DashboardLayout>
  );
}
