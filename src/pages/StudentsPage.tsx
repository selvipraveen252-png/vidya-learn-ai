import { DashboardLayout } from '@/layouts/DashboardLayout';
import { students, departments } from '@/data/mockData';
import { useState } from 'react';
import { Input } from '@/components/ui/input';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Search, Users } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function StudentsPage() {
  const [search, setSearch] = useState('');
  const [deptFilter, setDeptFilter] = useState('all');

  const filtered = students.filter(s => {
    const q = search.toLowerCase();
    const matchSearch = !q || s.name.toLowerCase().includes(q) || s.registerNumber?.toLowerCase().includes(q) || s.email.toLowerCase().includes(q);
    const matchDept = deptFilter === 'all' || s.department === deptFilter;
    return matchSearch && matchDept;
  });

  const deptCounts = departments.map(d => ({
    ...d,
    count: students.filter(s => s.department === d.shortName).length,
  }));

  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-7xl mx-auto">
        <div className="flex items-center justify-between flex-wrap gap-3">
          <div>
            <h1 className="font-display text-2xl font-bold">Students</h1>
            <p className="text-sm text-muted-foreground">{filtered.length} of {students.length} students</p>
          </div>
        </div>

        {/* Department quick filter chips */}
        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setDeptFilter('all')}
            className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
              deptFilter === 'all' ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
            }`}
          >
            All ({students.length})
          </button>
          {deptCounts.map(d => (
            <button
              key={d.id}
              onClick={() => setDeptFilter(d.shortName)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                deptFilter === d.shortName ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {d.shortName} ({d.count})
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input placeholder="Search by name, register number, email..." className="pl-9" value={search} onChange={e => setSearch(e.target.value)} />
          </div>
          <Select value={deptFilter} onValueChange={setDeptFilter}>
            <SelectTrigger className="w-48">
              <SelectValue placeholder="Department" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Departments</SelectItem>
              {departments.map(d => (
                <SelectItem key={d.id} value={d.shortName}>{d.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="stat-card overflow-x-auto">
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Users className="w-10 h-10 mb-3 opacity-40" />
              <p className="font-medium">No students found</p>
              <p className="text-sm">Try adjusting your search or filter</p>
            </div>
          ) : (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>#</TableHead>
                  <TableHead>Name</TableHead>
                  <TableHead>Register No</TableHead>
                  <TableHead>Department</TableHead>
                  <TableHead>Year</TableHead>
                  <TableHead>Email</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filtered.slice(0, 100).map((s, i) => (
                  <TableRow key={s.id}>
                    <TableCell className="text-muted-foreground text-xs">{i + 1}</TableCell>
                    <TableCell className="font-medium">{s.name}</TableCell>
                    <TableCell><code className="text-xs bg-secondary px-1.5 py-0.5 rounded">{s.registerNumber}</code></TableCell>
                    <TableCell><Badge variant="secondary">{s.department}</Badge></TableCell>
                    <TableCell>{s.year}</TableCell>
                    <TableCell className="text-muted-foreground text-sm">{s.email}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
          {filtered.length > 100 && (
            <p className="text-xs text-muted-foreground text-center py-3">Showing first 100 of {filtered.length} results</p>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
