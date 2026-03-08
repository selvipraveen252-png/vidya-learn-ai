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
        <span className="text-xs font-medium text-primary">{completed}/{goals.length}</span>
      </div>
      <Progress value={progress} className="h-2 mb-4" />
      <div className="space-y-2.5">
        {goals.map(g => (
          <button key={g.id} onClick={() => toggleGoal(g.id)}
            className={`w-full flex items-center gap-3 p-2.5 rounded-lg text-left transition-all ${g.done ? 'bg-success/10' : 'hover:bg-secondary'}`}>
            {g.done ? (
              <CheckCircle2 className="w-4 h-4 text-success flex-shrink-0" />
            ) : (
              <Circle className="w-4 h-4 text-muted-foreground flex-shrink-0" />
            )}
            <span className={`text-sm flex-1 ${g.done ? 'line-through text-muted-foreground' : ''}`}>{g.text}</span>
            <span className="text-xs text-muted-foreground">{g.current}/{g.target}</span>
          </button>
        ))}
      </div>
      {progress === 100 && (
        <div className="mt-3 p-3 rounded-lg bg-success/10 text-center">
          <Trophy className="w-5 h-5 text-success mx-auto mb-1" />
          <p className="text-xs font-medium text-success">All goals completed! 🎉</p>
        </div>
      )}
    </div>
  );
}

export function StudyStreak() {
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const streakData = [true, true, true, true, true, true, true]; // 7 day streak
  const currentStreak = 7;

  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-display font-semibold flex items-center gap-2">
          <Flame className="w-4 h-4 text-warning" /> Study Streak
        </h3>
        <div className="flex items-center gap-1 bg-warning/10 px-2 py-1 rounded-full">
          <Flame className="w-3.5 h-3.5 text-warning" />
          <span className="text-xs font-bold text-warning">{currentStreak} days</span>
        </div>
      </div>
      <div className="flex justify-between gap-1">
        {days.map((day, i) => (
          <div key={day} className="flex flex-col items-center gap-1.5">
            <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
              streakData[i] ? 'gradient-bg' : 'bg-secondary'
            }`}>
              {streakData[i] ? (
                <Flame className="w-4 h-4 text-primary-foreground" />
              ) : (
                <div className="w-2 h-2 rounded-full bg-muted-foreground/30" />
              )}
            </div>
            <span className="text-[10px] text-muted-foreground">{day}</span>
          </div>
        ))}
      </div>
      <div className="mt-3 flex items-center gap-2 text-xs text-muted-foreground">
        <TrendingUp className="w-3 h-3 text-success" />
        <span>Best streak: 14 days</span>
      </div>
    </div>
  );
}
