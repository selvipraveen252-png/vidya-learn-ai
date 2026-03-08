import { useState } from 'react';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from '@/hooks/use-toast';
import { useNavigate } from 'react-router-dom';
import {
  Route, CheckCircle, Lock, Play, BookOpen, Brain,
  Sparkles, Loader2, Target, Zap, ChevronRight
} from 'lucide-react';

interface PathNode {
  id: string;
  title: string;
  description: string;
  type: 'course' | 'quiz' | 'project';
  status: 'completed' | 'current' | 'locked';
  courseId?: string;
  xp: number;
}

const learningPaths = [
  {
    id: 'dsa',
    title: 'Data Structures & Algorithms Mastery',
    description: 'Master fundamental CS concepts from basics to advanced',
    progress: 45,
    totalXP: 500,
    earnedXP: 225,
    nodes: [
      { id: '1', title: 'Arrays & Strings', description: 'Learn array manipulation and string processing', type: 'course' as const, status: 'completed' as const, courseId: '1', xp: 50 },
      { id: '2', title: 'Linked Lists', description: 'Master singly and doubly linked lists', type: 'course' as const, status: 'completed' as const, courseId: '1', xp: 50 },
      { id: '3', title: 'DSA Quiz 1', description: 'Test your arrays & lists knowledge', type: 'quiz' as const, status: 'completed' as const, xp: 25 },
      { id: '4', title: 'Stacks & Queues', description: 'LIFO and FIFO data structures', type: 'course' as const, status: 'completed' as const, courseId: '1', xp: 50 },
      { id: '5', title: 'Trees & Binary Trees', description: 'Tree traversals and BST operations', type: 'course' as const, status: 'current' as const, courseId: '1', xp: 75 },
      { id: '6', title: 'Graph Algorithms', description: 'BFS, DFS, shortest paths', type: 'course' as const, status: 'locked' as const, courseId: '1', xp: 75 },
      { id: '7', title: 'Dynamic Programming', description: 'Optimal substructure and memoization', type: 'course' as const, status: 'locked' as const, courseId: '1', xp: 100 },
      { id: '8', title: 'DSA Capstone Project', description: 'Build a pathfinding visualizer', type: 'project' as const, status: 'locked' as const, xp: 75 },
    ],
  },
  {
    id: 'ml',
    title: 'Machine Learning Engineer Path',
    description: 'From statistics to deploying ML models',
    progress: 20,
    totalXP: 600,
    earnedXP: 120,
    nodes: [
      { id: '1', title: 'Statistics & Probability', description: 'Foundation math for ML', type: 'course' as const, status: 'completed' as const, courseId: '5', xp: 60 },
      { id: '2', title: 'Linear Regression', description: 'Your first ML algorithm', type: 'course' as const, status: 'completed' as const, courseId: '5', xp: 60 },
      { id: '3', title: 'Classification Algorithms', description: 'Logistic regression, SVM, Decision Trees', type: 'course' as const, status: 'current' as const, courseId: '5', xp: 80 },
      { id: '4', title: 'Neural Networks Intro', description: 'Perceptrons to deep networks', type: 'course' as const, status: 'locked' as const, courseId: '6', xp: 100 },
      { id: '5', title: 'ML Quiz', description: 'Test your understanding', type: 'quiz' as const, status: 'locked' as const, xp: 40 },
      { id: '6', title: 'ML Project', description: 'Build a recommendation system', type: 'project' as const, status: 'locked' as const, xp: 100 },
    ],
  },
];

export default function LearningPathPage() {
  const navigate = useNavigate();
  const [selectedPath, setSelectedPath] = useState(learningPaths[0]);
  const [generatingPath, setGeneratingPath] = useState(false);

  const generateAIPath = async () => {
    setGeneratingPath(true);
    toast({ title: '🧠 AI is analyzing your performance...', description: 'Generating personalized path' });
    setTimeout(() => {
      setGeneratingPath(false);
      toast({ title: '✨ Path Updated!', description: 'AI has customized your learning path based on strengths and weaknesses' });
    }, 2000);
  };

  return (
    <DashboardLayout>
      <div className="max-w-5xl mx-auto space-y-6">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div>
            <h1 className="font-display text-2xl font-bold">Learning Path</h1>
            <p className="text-muted-foreground text-sm">AI-powered personalized learning journey</p>
          </div>
          <Button variant="outline" onClick={generateAIPath} disabled={generatingPath}>
            {generatingPath ? <Loader2 className="w-4 h-4 mr-1 animate-spin" /> : <Brain className="w-4 h-4 mr-1" />}
            AI Optimize Path
          </Button>
        </div>

        {/* Path selector */}
        <div className="grid sm:grid-cols-2 gap-4">
          {learningPaths.map(path => (
            <div
              key={path.id}
              onClick={() => setSelectedPath(path)}
              className={`stat-card cursor-pointer transition-all ${selectedPath.id === path.id ? 'border-primary/40 ring-1 ring-primary/20' : ''}`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-display font-semibold text-sm">{path.title}</h3>
                  <p className="text-xs text-muted-foreground mt-1">{path.description}</p>
                </div>
                <Badge variant="secondary">{path.progress}%</Badge>
              </div>
              <div className="mt-3 flex items-center gap-3">
                <Progress value={path.progress} className="h-2 flex-1" />
                <span className="text-xs text-primary font-medium">{path.earnedXP}/{path.totalXP} XP</span>
              </div>
            </div>
          ))}
        </div>

        {/* Path nodes */}
        <div className="stat-card">
          <h2 className="font-display font-bold text-lg mb-6">{selectedPath.title}</h2>
          <div className="space-y-1">
            {selectedPath.nodes.map((node, i) => (
              <div key={node.id} className="flex gap-4">
                {/* Timeline */}
                <div className="flex flex-col items-center">
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${
                    node.status === 'completed' ? 'bg-success/20 text-success' :
                    node.status === 'current' ? 'gradient-bg text-primary-foreground glow' :
                    'bg-secondary text-muted-foreground'
                  }`}>
                    {node.status === 'completed' ? <CheckCircle className="w-5 h-5" /> :
                     node.status === 'current' ? <Play className="w-5 h-5" /> :
                     <Lock className="w-4 h-4" />}
                  </div>
                  {i < selectedPath.nodes.length - 1 && (
                    <div className={`w-0.5 h-12 my-1 ${
                      node.status === 'completed' ? 'bg-success/40' : 'bg-border'
                    }`} />
                  )}
                </div>

                {/* Content */}
                <div className={`flex-1 pb-6 ${node.status === 'locked' ? 'opacity-50' : ''}`}>
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-sm">{node.title}</h4>
                    <Badge variant="secondary" className="text-[10px] capitalize">{node.type}</Badge>
                    <Badge variant="outline" className="text-[10px]"><Zap className="w-2.5 h-2.5 mr-0.5" />{node.xp} XP</Badge>
                  </div>
                  <p className="text-xs text-muted-foreground mt-1">{node.description}</p>
                  {node.status === 'current' && (
                    <Button size="sm" className="mt-2 gradient-bg border-0"
                      onClick={() => node.courseId && navigate(`/courses/${node.courseId}`)}>
                      Continue <ChevronRight className="w-3 h-3 ml-1" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
