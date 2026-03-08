import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { DashboardLayout } from '@/layouts/DashboardLayout';
import { quizStore, QuizData } from '@/data/quizStore';
import { currentUser } from '@/data/mockData';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { toast } from '@/hooks/use-toast';
import { Clock, CheckCircle, XCircle, ArrowLeft, ArrowRight, Flag, Trophy, RotateCcw } from 'lucide-react';

export default function QuizTakePage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [quiz, setQuiz] = useState<QuizData | null>(null);
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [submitted, setSubmitted] = useState(false);
  const [timeLeft, setTimeLeft] = useState(0);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    if (id) {
      const q = quizStore.getQuizById(id);
      if (q) {
        setQuiz(q);
        setAnswers(new Array(q.questions.length).fill(null));
        setTimeLeft(q.timeLimit * 60);
      }
    }
  }, [id]);

  useEffect(() => {
    if (!started || submitted || timeLeft <= 0) return;
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          handleSubmit();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [started, submitted, timeLeft]);

  if (!quiz) {
    return (
      <DashboardLayout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Quiz not found</p>
        </div>
      </DashboardLayout>
    );
  }

  const existingAttempt = quizStore.getAttemptsByStudent(currentUser.id).find(a => a.quizId === quiz.id);

  const selectAnswer = (optIndex: number) => {
    if (submitted) return;
    const newAnswers = [...answers];
    newAnswers[currentQ] = optIndex;
    setAnswers(newAnswers);
  };

  const handleSubmit = () => {
    const score = answers.reduce((acc, ans, i) => {
      return acc + (ans === quiz.questions[i].correctAnswer ? 1 : 0);
    }, 0);
    
    quizStore.submitAttempt({
      quizId: quiz.id,
      studentId: currentUser.id,
      studentName: currentUser.name,
      answers: answers.map(a => a ?? -1),
      score,
      totalQuestions: quiz.questions.length,
      completedAt: new Date().toISOString().split('T')[0],
    });
    
    setSubmitted(true);
    toast({ title: '🎉 Quiz Submitted!', description: `You scored ${score}/${quiz.questions.length}` });
  };

  const score = submitted ? answers.reduce((acc, ans, i) => acc + (ans === quiz.questions[i].correctAnswer ? 1 : 0), 0) : 0;
  const pct = Math.round((score / quiz.questions.length) * 100);
  const answeredCount = answers.filter(a => a !== null).length;
  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;

  if (existingAttempt && !started && !submitted) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto space-y-6">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          <div className="stat-card text-center space-y-4">
            <Trophy className="w-16 h-16 text-primary mx-auto" />
            <h2 className="font-display text-xl font-bold">Already Completed!</h2>
            <p className="text-muted-foreground">You scored <span className="font-bold text-foreground">{existingAttempt.score}/{existingAttempt.totalQuestions}</span> ({Math.round((existingAttempt.score / existingAttempt.totalQuestions) * 100)}%)</p>
            <Button onClick={() => { setStarted(true); setAnswers(new Array(quiz.questions.length).fill(null)); setTimeLeft(quiz.timeLimit * 60); }}>
              <RotateCcw className="w-4 h-4 mr-1" /> Retake Quiz
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (!started && !submitted) {
    return (
      <DashboardLayout>
        <div className="max-w-2xl mx-auto space-y-6">
          <Button variant="ghost" size="sm" onClick={() => navigate(-1)}>
            <ArrowLeft className="w-4 h-4 mr-1" /> Back
          </Button>
          <div className="stat-card text-center space-y-4">
            <div className="w-16 h-16 rounded-2xl gradient-bg flex items-center justify-center mx-auto">
              <Flag className="w-8 h-8 text-primary-foreground" />
            </div>
            <h2 className="font-display text-xl font-bold">{quiz.title}</h2>
            <p className="text-muted-foreground">{quiz.courseName}</p>
            <div className="flex justify-center gap-4 text-sm">
              <Badge variant="secondary">{quiz.questions.length} Questions</Badge>
              <Badge variant="secondary"><Clock className="w-3 h-3 mr-1" /> {quiz.timeLimit} min</Badge>
              <Badge variant="secondary">By {quiz.createdByName}</Badge>
            </div>
            <Button className="gradient-bg border-0" size="lg" onClick={() => setStarted(true)}>
              Start Quiz
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  if (submitted) {
    return (
      <DashboardLayout>
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="stat-card text-center space-y-4">
            <Trophy className={`w-20 h-20 mx-auto ${pct >= 80 ? 'text-primary' : pct >= 60 ? 'text-warning' : 'text-destructive'}`} />
            <h2 className="font-display text-2xl font-bold">
              {pct >= 80 ? '🎉 Excellent!' : pct >= 60 ? '👍 Good Job!' : '📚 Keep Practicing!'}
            </h2>
            <div className="text-4xl font-display font-bold">{score}/{quiz.questions.length}</div>
            <Badge className={pct >= 80 ? 'gradient-bg border-0 text-primary-foreground' : ''} variant={pct >= 80 ? 'default' : 'secondary'}>
              {pct}%
            </Badge>
          </div>

          <h3 className="font-display font-semibold text-lg">Review Answers</h3>
          <div className="space-y-4">
            {quiz.questions.map((q, i) => {
              const isCorrect = answers[i] === q.correctAnswer;
              return (
                <div key={q.id} className={`stat-card border-l-4 ${isCorrect ? 'border-l-primary' : 'border-l-destructive'}`}>
                  <div className="flex items-start gap-2">
                    {isCorrect ? <CheckCircle className="w-5 h-5 text-primary mt-0.5" /> : <XCircle className="w-5 h-5 text-destructive mt-0.5" />}
                    <div className="flex-1">
                      <p className="font-medium text-sm">Q{i + 1}. {q.question}</p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
                        {q.options.map((opt, oi) => (
                          <div key={oi} className={`px-3 py-2 rounded-lg text-sm border ${
                            oi === q.correctAnswer ? 'bg-primary/10 border-primary text-primary font-medium' :
                            oi === answers[i] && oi !== q.correctAnswer ? 'bg-destructive/10 border-destructive text-destructive' :
                            'border-border text-muted-foreground'
                          }`}>
                            {String.fromCharCode(65 + oi)}. {opt}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => navigate(-1)}>
              <ArrowLeft className="w-4 h-4 mr-1" /> Back to Dashboard
            </Button>
          </div>
        </div>
      </DashboardLayout>
    );
  }

  const q = quiz.questions[currentQ];

  return (
    <DashboardLayout>
      <div className="max-w-3xl mx-auto space-y-6">
        {/* Header */}
        <div className="stat-card">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-display font-semibold">{quiz.title}</h2>
            <Badge variant={timeLeft < 60 ? 'destructive' : 'secondary'} className="text-sm">
              <Clock className="w-3.5 h-3.5 mr-1" /> {mins}:{secs.toString().padStart(2, '0')}
            </Badge>
          </div>
          <div className="flex items-center gap-3">
            <Progress value={((currentQ + 1) / quiz.questions.length) * 100} className="h-2 flex-1" />
            <span className="text-xs text-muted-foreground font-medium">{currentQ + 1}/{quiz.questions.length}</span>
          </div>
          {/* Question nav dots */}
          <div className="flex gap-1.5 mt-3 flex-wrap">
            {quiz.questions.map((_, i) => (
              <button key={i} onClick={() => setCurrentQ(i)}
                className={`w-8 h-8 rounded-lg text-xs font-medium transition-all ${
                  i === currentQ ? 'gradient-bg text-primary-foreground' :
                  answers[i] !== null ? 'bg-primary/20 text-primary' :
                  'bg-secondary text-muted-foreground hover:bg-accent'
                }`}>
                {i + 1}
              </button>
            ))}
          </div>
        </div>

        {/* Question */}
        <div className="stat-card space-y-4">
          <div className="flex items-start gap-3">
            <span className="w-8 h-8 rounded-lg gradient-bg flex items-center justify-center text-primary-foreground font-bold text-sm flex-shrink-0">
              {currentQ + 1}
            </span>
            <p className="font-medium text-base pt-1">{q.question}</p>
          </div>
          <div className="space-y-3 pl-11">
            {q.options.map((opt, oi) => (
              <button key={oi} onClick={() => selectAnswer(oi)}
                className={`w-full text-left px-4 py-3 rounded-xl border-2 transition-all text-sm ${
                  answers[currentQ] === oi
                    ? 'border-primary bg-primary/10 text-primary font-medium'
                    : 'border-border hover:border-primary/40 hover:bg-accent/50'
                }`}>
                <span className={`inline-flex w-7 h-7 rounded-lg items-center justify-center mr-3 text-xs font-bold ${
                  answers[currentQ] === oi ? 'gradient-bg text-primary-foreground' : 'bg-secondary'
                }`}>
                  {String.fromCharCode(65 + oi)}
                </span>
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between">
          <Button variant="outline" disabled={currentQ === 0} onClick={() => setCurrentQ(currentQ - 1)}>
            <ArrowLeft className="w-4 h-4 mr-1" /> Previous
          </Button>
          <p className="text-xs text-muted-foreground">{answeredCount}/{quiz.questions.length} answered</p>
          {currentQ < quiz.questions.length - 1 ? (
            <Button onClick={() => setCurrentQ(currentQ + 1)}>
              Next <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          ) : (
            <Button className="gradient-bg border-0" onClick={handleSubmit} disabled={answeredCount < quiz.questions.length}>
              <Flag className="w-4 h-4 mr-1" /> Submit Quiz
            </Button>
          )}
        </div>
      </div>
    </DashboardLayout>
  );
}
