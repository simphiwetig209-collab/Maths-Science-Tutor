import React, { useState, useEffect, useRef } from 'react';
import { useRoute, Link } from 'wouter';
import { useStartExam, useSubmitExam } from '@workspace/api-client-react';
import { LayoutWrapper } from '@/components/layout-wrapper';
import { Card, CardContent, CardHeader, CardFooter } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { MathText } from '@/components/math-text';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Progress } from '@/components/ui/progress';
import { motion, AnimatePresence } from 'framer-motion';
import { Clock, AlertTriangle, CheckCircle2, XCircle, ArrowRight, Play, Trophy, ChevronLeft, ChevronRight } from 'lucide-react';
import { v4 as uuidv4 } from 'uuid';
import { AnswerEntry, ExamSession, ExamResult } from '@workspace/api-client-react';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';

type ExamState = 'intro' | 'active' | 'results';

export default function Exam() {
  const [, params] = useRoute('/exam/:gradeId/:subjectId/:termId');
  const termId = params?.termId;
  const gradeId = params?.gradeId;
  const subjectId = params?.subjectId;

  const [examState, setExamState] = useState<ExamState>('intro');
  const [sessionId, setSessionId] = useState<string>('');
  const [sessionData, setSessionData] = useState<ExamSession | null>(null);
  const [resultData, setResultData] = useState<ExamResult | null>(null);
  
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  
  const [timeLeft, setTimeLeft] = useState(0);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const startExamMutation = useStartExam();
  const submitExamMutation = useSubmitExam();

  useEffect(() => {
    // Generate UUID on mount for the session
    setSessionId(uuidv4());
  }, []);

  // Timer logic
  useEffect(() => {
    if (examState === 'active' && timeLeft > 0) {
      timerRef.current = setInterval(() => {
        setTimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerRef.current!);
            handleTimeUp();
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [examState, timeLeft]);

  const handleStart = () => {
    if (!termId || !sessionId) return;
    
    startExamMutation.mutate({
      data: { termId, sessionId }
    }, {
      onSuccess: (data) => {
        setSessionData(data);
        setTimeLeft(data.durationMinutes * 60);
        setExamState('active');
        setCurrentQuestionIndex(0);
        setAnswers({});
      }
    });
  };

  const handleSubmit = () => {
    if (!termId || !sessionId || !sessionData) return;
    
    if (timerRef.current) clearInterval(timerRef.current);
    
    const timeTaken = (sessionData.durationMinutes * 60) - timeLeft;
    
    const answerEntries: AnswerEntry[] = Object.entries(answers).map(([questionId, answer]) => ({
      questionId,
      answer
    }));

    submitExamMutation.mutate({
      data: {
        sessionId,
        termId,
        answers: answerEntries,
        timeTakenSeconds: timeTaken
      }
    }, {
      onSuccess: (data) => {
        setResultData(data);
        setExamState('results');
      }
    });
  };

  const handleTimeUp = () => {
    handleSubmit();
  };

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleAnswerChange = (val: string) => {
    if (!sessionData) return;
    const qId = sessionData.questions[currentQuestionIndex].id;
    setAnswers(prev => ({ ...prev, [qId]: val }));
  };

  // ---------------------------------------------------------------------------
  // INTRO VIEW
  // ---------------------------------------------------------------------------
  if (examState === 'intro') {
    return (
      <LayoutWrapper title="Exam Mode" backUrl={`/subject/${gradeId}/${subjectId}`}>
        <div className="flex-1 flex items-center justify-center p-4">
          <Card className="max-w-lg w-full rounded-3xl border-0 shadow-2xl overflow-hidden relative">
            <div className="absolute top-0 inset-x-0 h-32 bg-gradient-to-br from-rose-500 to-orange-500" />
            <div className="relative pt-12 pb-8 px-8 text-center z-10">
              <div className="w-24 h-24 mx-auto bg-white rounded-full shadow-xl flex items-center justify-center mb-6 border-4 border-rose-50">
                <Clock className="w-10 h-10 text-rose-500" />
              </div>
              <h2 className="font-display text-3xl font-bold mb-2 text-foreground">Term Exam</h2>
              <p className="text-muted-foreground mb-8">
                Test your knowledge under timed conditions.
              </p>
              
              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-4 border text-center">
                  <div className="text-xs font-bold uppercase text-muted-foreground mb-1">Duration</div>
                  <div className="text-2xl font-bold">60 <span className="text-sm font-normal text-muted-foreground">min</span></div>
                </div>
                <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-4 border text-center">
                  <div className="text-xs font-bold uppercase text-muted-foreground mb-1">Format</div>
                  <div className="text-lg font-bold mt-1">Mixed</div>
                </div>
              </div>

              <div className="bg-amber-50 dark:bg-amber-950/30 text-amber-800 dark:text-amber-200 text-sm p-4 rounded-xl flex items-start gap-3 mb-8 text-left border border-amber-200">
                <AlertTriangle className="w-5 h-5 shrink-0 mt-0.5" />
                <p>Once you start the exam, the timer cannot be paused. Make sure you have a stable connection and quiet environment.</p>
              </div>

              <Button 
                size="lg" 
                className="w-full h-14 text-lg rounded-xl shadow-lg shadow-rose-500/25 bg-gradient-to-r from-rose-500 to-orange-500 hover:from-rose-600 hover:to-orange-600 border-0 hover:-translate-y-0.5 transition-all"
                onClick={handleStart}
                disabled={startExamMutation.isPending}
              >
                {startExamMutation.isPending ? 'Preparing Exam...' : (
                  <><Play className="w-5 h-5 mr-2 fill-current" /> Start Exam Now</>
                )}
              </Button>
            </div>
          </Card>
        </div>
      </LayoutWrapper>
    );
  }

  // ---------------------------------------------------------------------------
  // ACTIVE EXAM VIEW
  // ---------------------------------------------------------------------------
  if (examState === 'active' && sessionData) {
    const question = sessionData.questions[currentQuestionIndex];
    const qId = question.id;
    const currentAnswer = answers[qId] || '';
    const progressPercent = ((currentQuestionIndex + 1) / sessionData.questions.length) * 100;
    
    const isLastQuestion = currentQuestionIndex === sessionData.questions.length - 1;
    const answeredCount = Object.keys(answers).filter(k => answers[k] !== '').length;

    return (
      <div className="min-h-screen bg-background flex flex-col">
        {/* Exam Header (Sticky) */}
        <header className="sticky top-0 z-50 bg-background border-b shadow-sm">
          <div className="h-1 bg-muted">
            <div className="h-full bg-primary transition-all duration-300" style={{ width: `${progressPercent}%` }} />
          </div>
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="font-medium text-muted-foreground flex items-center gap-2">
              <span className="font-bold text-foreground">Question {currentQuestionIndex + 1}</span> of {sessionData.questions.length}
            </div>
            
            <div className={`font-mono text-xl font-bold flex items-center gap-2 px-4 py-1.5 rounded-full ${timeLeft < 300 ? 'bg-rose-100 text-rose-600 animate-pulse' : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'}`}>
              <Clock className="w-5 h-5" />
              {formatTime(timeLeft)}
            </div>

            <div className="hidden md:block">
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button variant="outline" className="font-semibold text-rose-600 border-rose-200 hover:bg-rose-50">
                    Finish Exam
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Are you sure?</AlertDialogTitle>
                    <AlertDialogDescription>
                      You have answered {answeredCount} out of {sessionData.questions.length} questions.
                      Once submitted, you cannot change your answers.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Continue Exam</AlertDialogCancel>
                    <AlertDialogAction onClick={handleSubmit} className="bg-primary hover:bg-primary/90">Submit Anyway</AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            </div>
          </div>
        </header>

        {/* Main Question Area */}
        <main className="flex-1 overflow-y-auto bg-slate-50/50 dark:bg-background/50">
          <div className="max-w-3xl mx-auto px-4 py-8 md:py-12">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuestionIndex}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.2 }}
              >
                <Card className="rounded-2xl border shadow-sm mb-8 overflow-hidden bg-card">
                  <div className="px-6 py-4 bg-muted/30 border-b flex justify-between items-center">
                    <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">
                      {question.type.replace('_', ' ')}
                    </span>
                    <span className="text-sm font-bold bg-background px-3 py-1 rounded-md border shadow-sm">
                      {question.marks} {question.marks === 1 ? 'mark' : 'marks'}
                    </span>
                  </div>
                  
                  <CardContent className="p-6 md:p-8">
                    <div className="text-lg md:text-xl font-medium mb-8 leading-relaxed">
                      <MathText>{question.questionText}</MathText>
                    </div>

                    {question.type === 'multiple_choice' && question.options && (
                      <RadioGroup 
                        value={currentAnswer} 
                        onValueChange={handleAnswerChange}
                        className="space-y-3"
                      >
                        {question.options.map((opt, i) => {
                          const letter = String.fromCharCode(65 + i);
                          const isSelected = currentAnswer === opt;
                          
                          return (
                            <div key={i} className="flex items-center space-x-2">
                              <RadioGroupItem value={opt} id={`opt${i}`} className="peer sr-only" />
                              <Label 
                                htmlFor={`opt${i}`}
                                className={`flex flex-1 items-center gap-4 p-5 rounded-xl border-2 cursor-pointer transition-all hover-elevate
                                  ${isSelected 
                                    ? 'border-primary ring-1 ring-primary bg-primary/5' 
                                    : 'border-border bg-background hover:border-primary/50 hover:bg-muted/50'}`}
                              >
                                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold shrink-0 transition-colors
                                  ${isSelected ? 'bg-primary text-primary-foreground shadow-sm' : 'bg-muted text-muted-foreground group-hover:bg-primary/20'}`}>
                                  {letter}
                                </div>
                                <div className="flex-1 font-medium text-base">
                                  <MathText>{opt}</MathText>
                                </div>
                              </Label>
                            </div>
                          );
                        })}
                      </RadioGroup>
                    )}

                    {(question.type === 'short_answer' || question.type === 'calculation') && (
                      <div className="space-y-4 pt-4">
                        <Label htmlFor="answer-input" className="text-base font-semibold">Your Answer</Label>
                        <Input 
                          id="answer-input"
                          placeholder="Type your final answer here..."
                          value={currentAnswer}
                          onChange={(e) => handleAnswerChange(e.target.value)}
                          className="h-16 text-lg px-4 rounded-xl border-2 focus-visible:ring-primary/20 focus-visible:border-primary transition-all"
                          autoFocus
                        />
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            </AnimatePresence>
          </div>
        </main>

        {/* Footer Navigation */}
        <footer className="bg-background border-t p-4 md:p-6 shrink-0">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <Button 
              variant="outline" 
              size="lg"
              className="h-14 px-6 rounded-xl hover-elevate"
              disabled={currentQuestionIndex === 0}
              onClick={() => setCurrentQuestionIndex(prev => prev - 1)}
            >
              <ChevronLeft className="w-5 h-5 mr-2" /> Previous
            </Button>
            
            <div className="hidden md:flex gap-1">
              {sessionData.questions.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentQuestionIndex(idx)}
                  className={`w-8 h-8 rounded-md text-xs font-bold transition-all
                    ${currentQuestionIndex === idx ? 'bg-primary text-primary-foreground shadow-md scale-110' : 
                      answers[q.id] ? 'bg-primary/20 text-primary border border-primary/30' : 'bg-muted text-muted-foreground hover:bg-muted/80'}`}
                >
                  {idx + 1}
                </button>
              ))}
            </div>

            {!isLastQuestion ? (
              <Button 
                size="lg"
                className="h-14 px-8 rounded-xl hover-elevate bg-secondary text-secondary-foreground hover:bg-secondary/80 border"
                onClick={() => setCurrentQuestionIndex(prev => prev + 1)}
              >
                Next <ChevronRight className="w-5 h-5 ml-2" />
              </Button>
            ) : (
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button 
                    size="lg"
                    className="h-14 px-8 rounded-xl bg-primary text-primary-foreground hover-elevate shadow-lg shadow-primary/20"
                  >
                    Submit Exam <CheckCircle2 className="w-5 h-5 ml-2" />
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent>
                  <AlertDialogHeader>
                    <AlertDialogTitle>Ready to submit?</AlertDialogTitle>
                    <AlertDialogDescription>
                      You have answered {answeredCount} out of {sessionData.questions.length} questions.
                      Make sure you have reviewed your answers.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Review Answers</AlertDialogCancel>
                    <AlertDialogAction 
                      onClick={handleSubmit} 
                      className="bg-primary hover:bg-primary/90"
                      disabled={submitExamMutation.isPending}
                    >
                      {submitExamMutation.isPending ? 'Submitting...' : 'Yes, Submit Exam'}
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>
            )}
          </div>
        </footer>
      </div>
    );
  }

  // ---------------------------------------------------------------------------
  // RESULTS VIEW
  // ---------------------------------------------------------------------------
  if (examState === 'results' && resultData) {
    const isPassed = resultData.percentage >= 50; // standard pass mark
    
    return (
      <LayoutWrapper hideHeader>
        <div className="min-h-screen bg-slate-50 dark:bg-background py-12 px-4">
          <div className="max-w-4xl mx-auto">
            
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", bounce: 0.4 }}
              className="mb-12"
            >
              <Card className={`rounded-3xl border-0 shadow-2xl overflow-hidden text-center relative ${isPassed ? 'bg-gradient-to-br from-emerald-500 to-teal-500 text-white' : 'bg-gradient-to-br from-rose-500 to-orange-500 text-white'}`}>
                {/* Confetti or decorative abstract bg could go here */}
                <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI4IiBoZWlnaHQ9IjgiPgo8cmVjdCB3aWR0aD0iOCIgaGVpZ2h0PSI4IiBmaWxsPSIjZmZmIiBmaWxsLW9wYWNpdHk9IjAuMSI+PC9yZWN0Pgo8cGF0aCBkPSJNMCAwTDggOFpNOCAwTDAgOFoiIHN0cm9rZT0iI2ZmZiIgc3Ryb2tlLW9wYWNpdHk9IjAuMiIgc3Ryb2tlLXdpZHRoPSIxIj48L3BhdGg+Cjwvc3ZnPg==')] mix-blend-overlay"></div>
                
                <CardContent className="pt-16 pb-12 px-8 relative z-10">
                  <div className="w-24 h-24 mx-auto rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center mb-6 shadow-inner border border-white/30">
                    {isPassed ? <Trophy className="w-12 h-12 text-white" /> : <AlertTriangle className="w-12 h-12 text-white" />}
                  </div>
                  
                  <h2 className="font-display text-4xl font-bold mb-2">
                    {isPassed ? 'Exam Passed!' : 'Needs Improvement'}
                  </h2>
                  <p className="text-white/80 text-lg mb-10">
                    You completed the term exam in {formatTime(resultData.timeTakenSeconds)}.
                  </p>
                  
                  <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto">
                    <div className="bg-black/20 rounded-2xl p-4 backdrop-blur-md border border-white/10">
                      <div className="text-white/70 text-xs font-bold uppercase tracking-wider mb-1">Score</div>
                      <div className="text-3xl font-bold">{resultData.score}<span className="text-lg opacity-70">/{resultData.totalMarks}</span></div>
                    </div>
                    <div className="bg-black/20 rounded-2xl p-4 backdrop-blur-md border border-white/10">
                      <div className="text-white/70 text-xs font-bold uppercase tracking-wider mb-1">Percentage</div>
                      <div className="text-3xl font-bold">{Math.round(resultData.percentage)}%</div>
                    </div>
                    <div className="bg-black/20 rounded-2xl p-4 backdrop-blur-md border border-white/10">
                      <div className="text-white/70 text-xs font-bold uppercase tracking-wider mb-1">Status</div>
                      <div className="text-2xl font-bold mt-1">{resultData.passed ? 'PASS' : 'FAIL'}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            <div className="flex gap-4 justify-center mb-12">
              <Link href={`/subject/${gradeId}/${subjectId}`}>
                <Button size="lg" variant="outline" className="h-14 px-8 rounded-xl bg-background border-2 hover:bg-muted font-semibold">
                  Back to Subject
                </Button>
              </Link>
            </div>

            <h3 className="font-display text-2xl font-bold mb-6 px-2">Detailed Review</h3>
            
            <div className="space-y-6">
              {resultData.questionResults.map((result, i) => {
                const isQCorrect = result.correct;
                
                return (
                  <Card key={result.questionId} className={`rounded-2xl border shadow-sm overflow-hidden ${isQCorrect ? 'border-emerald-200' : 'border-rose-200'}`}>
                    <div className={`px-6 py-4 border-b flex justify-between items-center ${isQCorrect ? 'bg-emerald-50 dark:bg-emerald-950/20' : 'bg-rose-50 dark:bg-rose-950/20'}`}>
                      <div className="flex items-center gap-3">
                        {isQCorrect ? <CheckCircle2 className="w-6 h-6 text-emerald-600" /> : <XCircle className="w-6 h-6 text-rose-600" />}
                        <span className={`font-bold ${isQCorrect ? 'text-emerald-800 dark:text-emerald-400' : 'text-rose-800 dark:text-rose-400'}`}>
                          Question {i + 1}
                        </span>
                      </div>
                      <span className="font-bold text-sm bg-background px-3 py-1 rounded-md border shadow-sm">
                        {result.marksAwarded} / {result.marks} marks
                      </span>
                    </div>
                    
                    <CardContent className="p-6">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-4">
                          <div>
                            <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1 block">Your Answer</span>
                            <div className={`p-4 rounded-xl border ${isQCorrect ? 'bg-emerald-50/50 border-emerald-200' : 'bg-rose-50/50 border-rose-200'}`}>
                              {result.studentAnswer ? (
                                <MathText className="font-medium">{result.studentAnswer}</MathText>
                              ) : (
                                <span className="text-muted-foreground italic">No answer provided</span>
                              )}
                            </div>
                          </div>
                          
                          {!isQCorrect && (
                            <div>
                              <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-1 block">Correct Answer</span>
                              <div className="p-4 rounded-xl border bg-slate-50 dark:bg-slate-900 border-slate-200">
                                <MathText className="font-medium">{result.correctAnswer}</MathText>
                              </div>
                            </div>
                          )}
                        </div>
                        
                        <div className="bg-slate-50 dark:bg-slate-900 rounded-xl p-5 border">
                          <span className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-2">
                            <Lightbulb className="w-4 h-4" /> Explanation
                          </span>
                          <div className="prose dark:prose-invert max-w-none text-sm leading-relaxed">
                            <MathText>{result.explanation}</MathText>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>

          </div>
        </div>
      </LayoutWrapper>
    );
  }

  return null;
}
