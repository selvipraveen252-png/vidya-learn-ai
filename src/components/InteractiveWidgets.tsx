import { useState } from 'react';
import { Target, CheckCircle2, Circle, Flame, Trophy, TrendingUp } from 'lucide-react';
import { Progress } from '@/components/ui/progress';

const defaultGoals = [
  { id: '1', text: 'Complete 2 DSA lessons', target: 2, current: 1, done: false },
  { id: '2', text: 'Solve 5 practice problems', target: 5, current: 3, done: false },
  { id: '3', text: 'Take 1 quiz', target: 1, current: 1, done: true },
  { id: '4', text: 'Review weak topics', target: 1, current: 0, done: false },
];

export function DailyGoals() {
  const [goals, setGoals] = useState(defaultGoals);

  const toggleGoal = (id: string) => {
    setGoals(prev => prev.map(g =>
      g.id === id ? { ...g, done: !g.done, current: !g.done ? g.target : 0 } : g
    ));
  };

  const completed = goals.filter(g => g.done).length;
  const progress = Math.round((completed / goals.length) * 100);

  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold flex items-center gap-2">
          <Target className="w-4 h-4 text-primary" /> Daily Goals
        </h3>
        <span className="text-xs font-bold text-primary bg-primary/10 px-2 py-0.5 rounded-full">{completed}/{goals.length}</span>
      </div>
      <Progress value={progress} className="h-2.5 mb-4" />
      <div className="space-y-1.5">
        {goals.map(g => (
          <button key={g.id} onClick={() => toggleGoal(g.id)}
            className={`w-full flex items-center gap-3 p-2.5 rounded-xl text-left transition-all ${g.done ? 'bg-success/8' : 'hover:bg-accent/50'}`}>
            {g.done ? (
              <CheckCircle2 className="w-4.5 h-4.5 text-success flex-shrink-0" />
            ) : (
              <Circle className="w-4.5 h-4.5 text-muted-foreground/40 flex-shrink-0" />
            )}
            <span className={`text-sm flex-1 ${g.done ? 'line-through text-muted-foreground' : ''}`}>{g.text}</span>
            <span className="text-xs text-muted-foreground font-medium">{g.current}/{g.target}</span>
          </button>
        ))}
      </div>
      {progress === 100 && (
        <div className="mt-3 p-3 rounded-xl gradient-bg text-center">
          <Trophy className="w-5 h-5 text-primary-foreground mx-auto mb-1" />
          <p className="text-xs font-semibold text-primary-foreground">All goals completed! 🎉</p>
        </div>
      )}
    </div>
  );
}

export function StudyStreak() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const streakData = [true, true, true, true, true, true, true];
  const currentStreak = 7;

  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold flex items-center gap-2">
          <Flame className="w-4 h-4 text-warning" /> Study Streak
        </h3>
        <div className="flex items-center gap-1.5 gradient-warm px-2.5 py-1 rounded-full">
          <Flame className="w-3.5 h-3.5 text-primary-foreground" />
          <span className="text-xs font-bold text-primary-foreground">{currentStreak} days</span>
        </div>
      </div>
      <div className="flex justify-between gap-1.5">
        {days.map((day, i) => (
          <div key={day} className="flex flex-col items-center gap-2">
            <div className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
              streakData[i] ? 'gradient-bg glow' : 'bg-secondary'
            }`}>
              {streakData[i] ? (
                <Flame className="w-4 h-4 text-primary-foreground" />
              ) : (
                <div className="w-2.5 h-2.5 rounded-full bg-muted-foreground/20" />
              )}
            </div>
            <span className="text-[10px] font-medium text-muted-foreground">{day}</span>
          </div>
        ))}
      </div>
      <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground p-2 rounded-lg bg-secondary/50">
        <TrendingUp className="w-3.5 h-3.5 text-success" />
        <span>Personal best: <strong className="text-foreground">14 days</strong></span>
      </div>
    </div>
  );
}
