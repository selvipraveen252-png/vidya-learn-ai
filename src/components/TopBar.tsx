import { Bell, Search, X } from 'lucide-react';
import { SidebarTrigger } from '@/components/ui/sidebar';
import { useAuth } from '@/hooks/useAuth';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem,
  DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger
} from '@/components/ui/dropdown-menu';
import { notifications, courses, students, teachers } from '@/data/mockData';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export function TopBar() {
  const { userName, userRole, setRole } = useAuth();
  const unread = notifications.filter(n => !n.read).length;
  const navigate = useNavigate();
  const [query, setQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);

  const q = query.toLowerCase().trim();
  const matchedCourses = q ? courses.filter(c => c.title.toLowerCase().includes(q) || c.department.toLowerCase().includes(q)).slice(0, 4) : [];
  const matchedStudents = q ? students.filter(s => s.name.toLowerCase().includes(q) || s.registerNumber?.toLowerCase().includes(q)).slice(0, 4) : [];
  const matchedTeachers = q ? teachers.filter(t => t.name.toLowerCase().includes(q) || t.department?.toLowerCase().includes(q)).slice(0, 4) : [];
  const hasResults = matchedCourses.length > 0 || matchedStudents.length > 0 || matchedTeachers.length > 0;

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) setShowResults(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSelect = (type: string, id: string) => {
    setQuery('');
    setShowResults(false);
    if (type === 'course') navigate(`/courses/${id}`);
    else if (type === 'student') navigate('/students');
    else if (type === 'teacher') navigate('/teachers');
  };

  return (
    <header className="h-14 flex items-center justify-between border-b border-border bg-card px-4 gap-4">
      <div className="flex items-center gap-3">
        <SidebarTrigger />
        <div className="relative hidden md:block" ref={searchRef}>
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search courses, students..."
            className="pl-9 w-64 h-9 bg-secondary border-0"
            value={query}
            onChange={e => { setQuery(e.target.value); setShowResults(true); }}
            onFocus={() => q && setShowResults(true)}
          />
          {query && (
            <button onClick={() => { setQuery(''); setShowResults(false); }} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground">
              <X className="h-4 w-4" />
            </button>
          )}
          {showResults && q && (
            <div className="absolute top-full left-0 mt-1 w-80 bg-card border border-border rounded-lg shadow-lg z-50 max-h-80 overflow-y-auto">
              {!hasResults && <p className="p-3 text-sm text-muted-foreground">No results for "{query}"</p>}
              {matchedCourses.length > 0 && (
                <>
                  <p className="px-3 pt-2 pb-1 text-xs font-semibold text-muted-foreground uppercase">Courses</p>
                  {matchedCourses.map(c => (
                    <button key={c.id} onClick={() => handleSelect('course', c.id)} className="w-full text-left px-3 py-2 hover:bg-secondary flex items-center gap-2 text-sm">
                      <span className="font-medium">{c.title}</span>
                      <Badge variant="secondary" className="text-[10px] ml-auto">{c.department}</Badge>
                    </button>
                  ))}
                </>
              )}
              {matchedStudents.length > 0 && (
                <>
                  <p className="px-3 pt-2 pb-1 text-xs font-semibold text-muted-foreground uppercase">Students</p>
                  {matchedStudents.map(s => (
                    <button key={s.id} onClick={() => handleSelect('student', s.id)} className="w-full text-left px-3 py-2 hover:bg-secondary flex items-center gap-2 text-sm">
                      <span className="font-medium">{s.name}</span>
                      <span className="text-muted-foreground text-xs ml-auto">{s.registerNumber}</span>
                    </button>
                  ))}
                </>
              )}
              {matchedTeachers.length > 0 && (
                <>
                  <p className="px-3 pt-2 pb-1 text-xs font-semibold text-muted-foreground uppercase">Teachers</p>
                  {matchedTeachers.map(t => (
                    <button key={t.id} onClick={() => handleSelect('teacher', t.id)} className="w-full text-left px-3 py-2 hover:bg-secondary flex items-center gap-2 text-sm">
                      <span className="font-medium">{t.name}</span>
                      <Badge variant="secondary" className="text-[10px] ml-auto">{t.department}</Badge>
                    </button>
                  ))}
                </>
              )}
            </div>
          )}
        </div>
      </div>
      <div className="flex items-center gap-3">
        {/* Role switcher for demo */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="sm" className="capitalize text-xs">
              {userRole}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Switch Role (Demo)</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={() => setRole('student')}>Student</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setRole('teacher')}>Teacher</DropdownMenuItem>
            <DropdownMenuItem onClick={() => setRole('admin')}>Admin</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="h-4 w-4" />
              {unread > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 rounded-full gradient-bg text-[10px] text-primary-foreground flex items-center justify-center">
                  {unread}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80">
            <DropdownMenuLabel>Notifications</DropdownMenuLabel>
            <DropdownMenuSeparator />
            {notifications.map(n => (
              <DropdownMenuItem key={n.id} className="flex flex-col items-start gap-1 py-2">
                <span className="font-medium text-sm">{n.title}</span>
                <span className="text-xs text-muted-foreground">{n.message}</span>
                <span className="text-xs text-muted-foreground">{n.time}</span>
              </DropdownMenuItem>
            ))}
          </DropdownMenuContent>
        </DropdownMenu>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full gradient-bg flex items-center justify-center text-primary-foreground text-sm font-semibold">
            {userName.charAt(0)}
          </div>
          <span className="text-sm font-medium hidden md:block">{userName}</span>
        </div>
      </div>
    </header>
  );
}