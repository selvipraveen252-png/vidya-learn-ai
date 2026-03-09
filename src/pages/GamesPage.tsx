import { useState, useEffect, useCallback } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Gamepad2, Brain, RotateCcw, Trophy, Timer, Zap, Puzzle, CheckCircle, XCircle, ArrowUp, ArrowDown } from 'lucide-react';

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
          <div className="text-center py-3 mb-3 rounded-xl bg-primary/10 border border-primary/30">
            <Trophy className="w-6 h-6 text-primary mx-auto mb-1" />
            <p className="font-semibold text-primary">You won in {moves} moves! 🎉</p>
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

// Algorithm Puzzle Game
interface AlgoPuzzle {
  title: string;
  description: string;
  steps: string[];
}

const ALGO_PUZZLES: AlgoPuzzle[] = [
  {
    title: 'Binary Search',
    description: 'Arrange the steps of Binary Search algorithm in correct order',
    steps: [
      'Set low = 0, high = n-1',
      'Calculate mid = (low + high) / 2',
      'Compare target with arr[mid]',
      'If target == arr[mid], return mid',
      'If target < arr[mid], set high = mid - 1',
      'If target > arr[mid], set low = mid + 1',
      'Repeat until low > high',
      'Return -1 (not found)',
    ],
  },
  {
    title: 'Bubble Sort',
    description: 'Arrange the steps of Bubble Sort algorithm in correct order',
    steps: [
      'Start from the first element',
      'Compare adjacent elements',
      'If left > right, swap them',
      'Move to next pair of elements',
      'After one pass, largest element is at the end',
      'Repeat for remaining unsorted elements',
      'If no swaps in a pass, array is sorted',
      'Return sorted array',
    ],
  },
  {
    title: 'Stack Push & Pop',
    description: 'Arrange the steps for Stack push and pop operations',
    steps: [
      'Check if stack is full (for push)',
      'Increment top pointer by 1',
      'Insert element at top position',
      'Check if stack is empty (for pop)',
      'Read element at top position',
      'Decrement top pointer by 1',
      'Return the popped element',
    ],
  },
  {
    title: 'BFS Traversal',
    description: 'Arrange the steps of Breadth-First Search in correct order',
    steps: [
      'Create an empty queue',
      'Enqueue the starting node',
      'Mark starting node as visited',
      'Dequeue a node from the queue',
      'Process the dequeued node',
      'Enqueue all unvisited neighbors',
      'Mark neighbors as visited',
      'Repeat until queue is empty',
    ],
  },
  {
    title: 'Insertion Sort',
    description: 'Arrange the steps of Insertion Sort in correct order',
    steps: [
      'Start from the second element (key)',
      'Store the key value',
      'Compare key with elements before it',
      'Shift larger elements one position right',
      'Insert key at the correct position',
      'Move to the next element',
      'Repeat until all elements are processed',
      'Array is now sorted',
    ],
  },
];

function AlgorithmPuzzleGame() {
  const [puzzleIdx, setPuzzleIdx] = useState(0);
  const [userOrder, setUserOrder] = useState<string[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [totalAttempts, setTotalAttempts] = useState(0);

  const puzzle = ALGO_PUZZLES[puzzleIdx];

  const initPuzzle = useCallback((idx: number) => {
    setPuzzleIdx(idx);
    const shuffled = [...ALGO_PUZZLES[idx].steps].sort(() => Math.random() - 0.5);
    setUserOrder(shuffled);
    setSubmitted(false);
  }, []);

  useEffect(() => { initPuzzle(0); }, [initPuzzle]);

  const moveStep = (index: number, direction: 'up' | 'down') => {
    if (submitted) return;
    const newOrder = [...userOrder];
    const swapIdx = direction === 'up' ? index - 1 : index + 1;
    if (swapIdx < 0 || swapIdx >= newOrder.length) return;
    [newOrder[index], newOrder[swapIdx]] = [newOrder[swapIdx], newOrder[index]];
    setUserOrder(newOrder);
  };

  const checkAnswer = () => {
    setSubmitted(true);
    setTotalAttempts(p => p + 1);
    const correct = userOrder.every((step, i) => step === puzzle.steps[i]);
    if (correct) setScore(s => s + 1);
  };

  const nextPuzzle = () => {
    initPuzzle((puzzleIdx + 1) % ALGO_PUZZLES.length);
  };

  const isCorrectPosition = (step: string, idx: number) => puzzle.steps[idx] === step;

  return (
    <Card className="glass-card lg:col-span-2">
      <CardHeader className="pb-2 flex flex-row items-center justify-between">
        <CardTitle className="text-base flex items-center gap-2">
          <Puzzle className="w-5 h-5 text-primary" /> Algorithm Puzzle
        </CardTitle>
        <div className="flex items-center gap-2">
          <Badge variant="secondary">Score: {score}/{totalAttempts}</Badge>
          <Button size="sm" variant="ghost" onClick={() => initPuzzle(puzzleIdx)}>
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <h3 className="font-semibold text-sm">{puzzle.title}</h3>
          <p className="text-xs text-muted-foreground">{puzzle.description}</p>
        </div>

        {/* Puzzle selector */}
        <div className="flex gap-1.5 flex-wrap">
          {ALGO_PUZZLES.map((p, i) => (
            <Button key={i} size="sm" variant={puzzleIdx === i ? 'default' : 'outline'}
              className={`text-xs ${puzzleIdx === i ? 'gradient-bg border-0' : ''}`}
              onClick={() => initPuzzle(i)}>
              {p.title}
            </Button>
          ))}
        </div>

        {/* Steps to arrange */}
        <div className="space-y-1.5">
          {userOrder.map((step, i) => (
            <div
              key={`${step}-${i}`}
              className={`flex items-center gap-2 p-2.5 rounded-xl border text-sm transition-all ${
                submitted
                  ? isCorrectPosition(step, i)
                    ? 'bg-green-500/10 border-green-500/30 text-green-700 dark:text-green-400'
                    : 'bg-destructive/10 border-destructive/30 text-destructive'
                  : 'bg-sidebar border-sidebar-border hover:border-primary/30'
              }`}
            >
              <span className="w-6 h-6 rounded-lg bg-primary/10 flex items-center justify-center text-xs font-bold text-primary flex-shrink-0">
                {i + 1}
              </span>
              <span className="flex-1 font-medium text-xs">{step}</span>
              {submitted ? (
                isCorrectPosition(step, i) ? (
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0" />
                ) : (
                  <XCircle className="w-4 h-4 text-destructive flex-shrink-0" />
                )
              ) : (
                <div className="flex flex-col gap-0.5">
                  <button onClick={() => moveStep(i, 'up')} disabled={i === 0}
                    className="p-0.5 hover:bg-primary/10 rounded disabled:opacity-30">
                    <ArrowUp className="w-3.5 h-3.5" />
                  </button>
                  <button onClick={() => moveStep(i, 'down')} disabled={i === userOrder.length - 1}
                    className="p-0.5 hover:bg-primary/10 rounded disabled:opacity-30">
                    <ArrowDown className="w-3.5 h-3.5" />
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="flex gap-2">
          {!submitted ? (
            <Button onClick={checkAnswer} className="gradient-bg glow">
              Check Answer
            </Button>
          ) : (
            <>
              {userOrder.every((step, i) => step === puzzle.steps[i]) ? (
                <div className="flex items-center gap-3 flex-1">
                  <Badge className="bg-green-500/20 text-green-600 border-green-500/30">
                    <CheckCircle className="w-3 h-3 mr-1" /> Correct! 🎉
                  </Badge>
                  <Button size="sm" onClick={nextPuzzle} className="gradient-bg border-0">Next Puzzle →</Button>
                </div>
              ) : (
                <div className="flex items-center gap-3 flex-1">
                  <Badge variant="destructive">
                    <XCircle className="w-3 h-3 mr-1" /> Not quite right
                  </Badge>
                  <Button size="sm" variant="outline" onClick={() => initPuzzle(puzzleIdx)}>Try Again</Button>
                  <Button size="sm" variant="outline" onClick={() => { setUserOrder([...puzzle.steps]); setSubmitted(true); }}>
                    Show Answer
                  </Button>
                </div>
              )}
            </>
          )}
        </div>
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
        <AlgorithmPuzzleGame />
      </div>
    </DashboardLayout>
  );
}
