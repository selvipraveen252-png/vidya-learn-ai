import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { performanceData, quizDistribution, courseCompletionData } from '@/data/mockData';

const COLORS = ['hsl(234 85% 56%)', 'hsl(262 83% 58%)', 'hsl(199 89% 48%)', 'hsl(142 71% 45%)', 'hsl(38 92% 50%)'];

export function PerformanceTrendChart() {
  return (
    <div className="stat-card">
      <h3 className="font-display font-semibold mb-4">Performance Trends</h3>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={performanceData}>
          <defs>
            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(234 85% 56%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(234 85% 56%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 91%)" />
          <XAxis dataKey="month" tick={{ fontSize: 12 }} stroke="hsl(220 10% 46%)" />
          <YAxis tick={{ fontSize: 12 }} stroke="hsl(220 10% 46%)" />
          <Tooltip contentStyle={{ borderRadius: '0.75rem', border: '1px solid hsl(220 13% 91%)', boxShadow: '0 4px 12px rgba(0,0,0,0.05)' }} />
          <Area type="monotone" dataKey="score" stroke="hsl(234 85% 56%)" fill="url(#colorScore)" strokeWidth={2} name="Avg Score" />
          <Line type="monotone" dataKey="engagement" stroke="hsl(142 71% 45%)" strokeWidth={2} dot={false} name="Engagement" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function QuizDistributionChart() {
  return (
    <div className="stat-card">
      <h3 className="font-display font-semibold mb-4">Quiz Score Distribution</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={quizDistribution}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 91%)" />
          <XAxis dataKey="range" tick={{ fontSize: 12 }} stroke="hsl(220 10% 46%)" />
          <YAxis tick={{ fontSize: 12 }} stroke="hsl(220 10% 46%)" />
          <Tooltip contentStyle={{ borderRadius: '0.75rem', border: '1px solid hsl(220 13% 91%)' }} />
          <Bar dataKey="count" fill="hsl(234 85% 56%)" radius={[6, 6, 0, 0]} name="Students" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CourseCompletionChart() {
  return (
    <div className="stat-card">
      <h3 className="font-display font-semibold mb-4">Course Completion Rates</h3>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={courseCompletionData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(220 13% 91%)" />
          <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 12 }} stroke="hsl(220 10% 46%)" />
          <YAxis type="category" dataKey="name" tick={{ fontSize: 12 }} stroke="hsl(220 10% 46%)" width={50} />
          <Tooltip contentStyle={{ borderRadius: '0.75rem', border: '1px solid hsl(220 13% 91%)' }} />
          <Bar dataKey="completion" fill="hsl(262 83% 58%)" radius={[0, 6, 6, 0]} name="Completion %" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function EngagementPieChart() {
  const data = [
    { name: 'Videos', value: 45 },
    { name: 'Quizzes', value: 25 },
    { name: 'Readings', value: 15 },
    { name: 'Projects', value: 15 },
  ];
  return (
    <div className="stat-card">
      <h3 className="font-display font-semibold mb-4">Engagement by Type</h3>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={90} dataKey="value" stroke="none">
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={{ borderRadius: '0.75rem', border: '1px solid hsl(220 13% 91%)' }} />
        </PieChart>
      </ResponsiveContainer>
      <div className="flex flex-wrap gap-3 justify-center mt-2">
        {data.map((d, i) => (
          <div key={d.name} className="flex items-center gap-1.5 text-xs">
            <div className="w-2.5 h-2.5 rounded-full" style={{ background: COLORS[i] }} />
            <span className="text-muted-foreground">{d.name} ({d.value}%)</span>
          </div>
        ))}
      </div>
    </div>
  );
}
