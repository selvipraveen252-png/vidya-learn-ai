import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line, PieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { performanceData, quizDistribution, courseCompletionData } from '@/data/mockData';

const COLORS = ['hsl(172 66% 50%)', 'hsl(262 83% 58%)', 'hsl(199 89% 48%)', 'hsl(152 60% 45%)', 'hsl(38 92% 50%)'];

export function PerformanceTrendChart() {
  return (
    <div className="stat-card">
      <h3 className="font-display font-semibold mb-1">Performance Trends</h3>
      <p className="text-xs text-muted-foreground mb-4">Score & engagement over time</p>
      <ResponsiveContainer width="100%" height={250}>
        <AreaChart data={performanceData}>
          <defs>
            <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(172 66% 50%)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="hsl(172 66% 50%)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="colorEngagement" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="hsl(262 83% 58%)" stopOpacity={0.2} />
              <stop offset="95%" stopColor="hsl(262 83% 58%)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 18% 90%)" vertical={false} />
          <XAxis dataKey="month" tick={{ fontSize: 11, fill: 'hsl(215 12% 50%)' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: 'hsl(215 12% 50%)' }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: '0.875rem', border: '1px solid hsl(214 18% 90%)', boxShadow: '0 8px 24px rgba(0,0,0,0.06)', fontSize: '12px' }} />
          <Area type="monotone" dataKey="score" stroke="hsl(172 66% 50%)" fill="url(#colorScore)" strokeWidth={2.5} name="Avg Score" />
          <Area type="monotone" dataKey="engagement" stroke="hsl(262 83% 58%)" fill="url(#colorEngagement)" strokeWidth={2} name="Engagement" />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function QuizDistributionChart() {
  return (
    <div className="stat-card">
      <h3 className="font-display font-semibold mb-1">Quiz Score Distribution</h3>
      <p className="text-xs text-muted-foreground mb-4">Student performance breakdown</p>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={quizDistribution}>
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 18% 90%)" vertical={false} />
          <XAxis dataKey="range" tick={{ fontSize: 11, fill: 'hsl(215 12% 50%)' }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 11, fill: 'hsl(215 12% 50%)' }} axisLine={false} tickLine={false} />
          <Tooltip contentStyle={{ borderRadius: '0.875rem', border: '1px solid hsl(214 18% 90%)', fontSize: '12px' }} />
          <Bar dataKey="count" fill="hsl(172 66% 50%)" radius={[8, 8, 0, 0]} name="Students" />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function CourseCompletionChart() {
  return (
    <div className="stat-card">
      <h3 className="font-display font-semibold mb-1">Course Completion Rates</h3>
      <p className="text-xs text-muted-foreground mb-4">Progress across all courses</p>
      <ResponsiveContainer width="100%" height={250}>
        <BarChart data={courseCompletionData} layout="vertical">
          <CartesianGrid strokeDasharray="3 3" stroke="hsl(214 18% 90%)" horizontal={false} />
          <XAxis type="number" domain={[0, 100]} tick={{ fontSize: 11, fill: 'hsl(215 12% 50%)' }} axisLine={false} tickLine={false} />
          <YAxis type="category" dataKey="name" tick={{ fontSize: 11, fill: 'hsl(215 12% 50%)' }} axisLine={false} tickLine={false} width={45} />
          <Tooltip contentStyle={{ borderRadius: '0.875rem', border: '1px solid hsl(214 18% 90%)', fontSize: '12px' }} />
          <Bar dataKey="completion" fill="hsl(262 83% 58%)" radius={[0, 8, 8, 0]} name="Completion %" />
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
      <h3 className="font-display font-semibold mb-1">Engagement by Type</h3>
      <p className="text-xs text-muted-foreground mb-4">How students spend their time</p>
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie data={data} cx="50%" cy="50%" innerRadius={55} outerRadius={90} dataKey="value" stroke="none" paddingAngle={3}>
            {data.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
          </Pie>
          <Tooltip contentStyle={{ borderRadius: '0.875rem', border: '1px solid hsl(214 18% 90%)', fontSize: '12px' }} />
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
