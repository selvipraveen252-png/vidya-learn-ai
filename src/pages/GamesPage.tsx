import { useState, useEffect, useCallback } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Gamepad2, Brain, RotateCcw, Trophy, Timer, Zap } from 'lucide-react';

// Memory Card Game
function MemoryGame() {
  const symbols = ['🐍', '☕', '⚛️', '🔧', '📊', '🧠', '💻', '🔒'];
  const [cards, setCards] = useState<{ id: number; symbol: string; flipped: boolean; matched: boolean }[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [won, setWon] = useState(false);

  const init = useCallback(() => {
    const deck = [...symbols, ...symbols]
      .sort(() => Math.random() - 0.5)
      .map((s, i) => ({ id: i, symbol: s, flipped: false, matched: false }));
    setCards(deck);
    setSelected([]);
    setMoves(0);
    setWon(false);
  }, []);

  useEffect(() => { init(); }, [init]);

  const flip = (idx: number) => {
    if (selected.length === 2 || cards[idx].flipped || cards[idx].matched) return;
    const next = cards.map((c, i) => i === idx ? { ...c, flipped: true } : c);
    const nextSel = [...selected, idx];
    setCards(next);
    setSelected(nextSel);

    if (nextSel.length === 2) {
      setMoves(m => m + 1);
      const [a, b] = nextSel;
      if (next[a].symbol === next[b].symbol) {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => (i === a || i === b) ? { ...c, matched: true } : c));
          setSelected([]);
          if (next.filter(c => !c.matched).length === 2) setWon(true);
        }, 400);
      } else {
        setTimeout(() => {
          setCards(prev => prev.map((c, i) => (i === a || i === b) ? { ...c, flipped: false } : c));
          setSelected([]);
        }, 800);
      }
    }
  };

  return (
    <Card className="glass-card">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base flex items-center gap-2"><Brain className="w-5 h-5 text-primary" /> Memory Match</CardTitle>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">Moves: {moves}</Badge>
          <Button size="sm" variant="ghost" onClick={init}><RotateCcw className="w-4 h-4" /></Button>
        </div>
      </CardHeader>
      <CardContent>
        {won && (
          <div className="text-center py-3 mb-3 rounded-xl bg-success/10 border border-success/30">
            <Trophy className="w-6 h-6 text-success mx-auto mb-1" />
            <p className="font-semibold text-success">You won in {moves} moves! 🎉</p>
          </div>
        )}
        <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto">
          {cards.map((card, i) => (
            <button key={card.id} onClick={() => flip(i)}
              className={`aspect-square rounded-xl text-2xl flex items-center justify-center transition-all duration-300 font-bold ${
                card.flipped || card.matched
                  ? 'bg-primary/10 border-2 border-primary/30 scale-95'
                  : 'bg-sidebar text-sidebar-foreground border border-sidebar-border hover:border-primary/40 hover:scale-105'
              } ${card.matched ? 'opacity-60' : ''}`}>
              {card.flipped || card.matched ? card.symbol : '?'}
            </button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

// Speed Typing Game
function TypingGame() {
  const words = ['algorithm', 'database', 'recursion', 'function', 'variable', 'compiler', 'pointer', 'object', 'interface', 'protocol'];
  const [target, setTarget] = useState('');
  const [input, setInput] = useState('');
  const [score, setScore] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [active, setActive] = useState(false);

  const start = () => {
    setScore(0);
    setTimeLeft(30);
    setActive(true);
    setTarget(words[Math.floor(Math.random() * words.length)]);
    setInput('');
  };

  useEffect(() => {
    if (!active || timeLeft <= 0) {
      if (timeLeft <= 0) setActive(false);
      return;
    }
    const t = setTimeout(() => setTimeLeft(p => p - 1), 1000);
    return () => clearTimeout(t);
  }, [active, timeLeft]);

  const handleInput = (val: string) => {
    setInput(val);
    if (val.toLowerCase() === target.toLowerCase()) {
      setScore(s => s + 1);
      setTarget(words[Math.floor(Math.random() * words.length)]);
      setInput('');
    }
  };

  return (
    <Card className="glass-card">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base flex items-center gap-2"><Zap className="w-5 h-5 text-warning" /> Speed Typing</CardTitle>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="gap-1"><Timer className="w-3 h-3" /> {timeLeft}s</Badge>
          <Badge className="gradient-bg border-0">Score: {score}</Badge>
        </div>
      </CardHeader>
      <CardContent className="text-center space-y-4">
        {!active ? (
          <div className="py-6">
            {timeLeft <= 0 && <p className="text-lg font-bold mb-2">Final Score: {score} 🎯</p>}
            <Button onClick={start} className="gradient-bg glow">Start Game</Button>
          </div>
        ) : (
          <>
            <p className="text-3xl font-mono font-bold tracking-widest text-primary">{target}</p>
            <input
              value={input}
              onChange={e => handleInput(e.target.value)}
              autoFocus
              className="w-full max-w-xs mx-auto text-center text-lg font-mono p-3 rounded-xl border border-border bg-background focus:outline-none focus:ring-2 focus:ring-primary/30"
              placeholder="Type here..."
            />
          </>
        )}
      </CardContent>
    </Card>
  );
}

export default function GamesPage() {
  return (
    <DashboardLayout>
      <div className="space-y-6 max-w-5xl mx-auto">
        <div>
          <h1 className="font-display text-2xl font-bold flex items-center gap-2">
            <Gamepad2 className="w-6 h-6 text-primary" /> Learning Games
          </h1>
          <p className="text-muted-foreground text-sm">Fun mini-games to sharpen your skills and earn XP</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          <MemoryGame />
          <TypingGame />
        </div>
      </div>
    </DashboardLayout>
  );
}
