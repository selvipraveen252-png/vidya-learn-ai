import { DashboardLayout } from '@/layouts/DashboardLayout';
import { CourseCard } from '@/components/CourseCard';
import { courses } from '@/data/mockData';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';

export default function CoursesPage() {
  const [search, setSearch] = useState('');
  const [dept, setDept] = useState('all');

  const filtered = courses.filter(c => {
    const matchSearch = c.title.toLowerCase().includes(search.toLowerCase());
    const matchDept = dept === 'all' || c.department === dept;
    return matchSearch && matchDept;
  });

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div>
          <h1 className="font-display text-2xl font-bold">Courses</h1>
          <p className="text-muted-foreground text-sm">Browse and manage your courses</p>
        </div>
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search courses..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <Select value={dept} onValueChange={setDept}>
            <SelectTrigger className="w-48"><SelectValue placeholder="Department" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              <SelectItem value="CSE">CSE</SelectItem>
              <SelectItem value="AI&DS">AI & DS</SelectItem>
              <SelectItem value="IT">IT</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {filtered.map((c, i) => <CourseCard key={c.id} course={c} index={i} />)}
        </div>
        {filtered.length === 0 && <p className="text-center text-muted-foreground py-12">No courses found</p>}
      </div>
    </DashboardLayout>
  );
}
