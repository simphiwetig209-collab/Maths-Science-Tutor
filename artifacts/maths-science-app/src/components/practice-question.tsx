import React, { useState } from 'react';
import { Question } from '@workspace/api-client-react';
import { Card, CardContent, CardFooter, CardHeader } from './ui/card';
import { Button } from './ui/button';
import { MathText } from './math-text';
import { Lightbulb, CheckCircle2, XCircle, ChevronRight } from 'lucide-react';
import { Label } from './ui/label';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { motion, AnimatePresence } from 'framer-motion';

interface PracticeQuestionProps {
  question: Question;
  index: number;
}

export function PracticeQuestion({ question, index }: PracticeQuestionProps) {
  const [showHint, setShowHint] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const isCorrect = isSubmitted && selectedAnswer.toLowerCase().trim() === question.correctAnswer.toLowerCase().trim();

  const handleSubmit = () => {
    if (!selectedAnswer) return;
    setIsSubmitted(true);
  };

  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case 'easy': return 'bg-emerald-100 text-emerald-800 dark:bg-emerald-900/30 dark:text-emerald-300 border-emerald-200';
      case 'medium': return 'bg-amber-100 text-amber-800 dark:bg-amber-900/30 dark:text-amber-300 border-amber-200';
      case 'hard': return 'bg-rose-100 text-rose-800 dark:bg-rose-900/30 dark:text-rose-300 border-rose-200';
      default: return 'bg-secondary text-secondary-foreground';
    }
  };

  return (
    <Card className="w-full border shadow-sm mb-6 overflow-hidden">
      <CardHeader className="bg-muted/50 border-b pb-4 flex flex-row items-start justify-between gap-4 space-y-0">
        <div className="flex gap-3 items-center">
          <div className="bg-background border shadow-sm w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm shrink-0">
            {index + 1}
          </div>
          <div>
            <Badge variant="outline" className={`capitalize ${getDifficultyColor(question.difficulty)}`}>
              {question.difficulty}
            </Badge>
          </div>
        </div>
        <div className="text-sm font-medium text-muted-foreground bg-background px-2 py-1 rounded-md border">
          {question.marks} {question.marks === 1 ? 'mark' : 'marks'}
        </div>
      </CardHeader>
      
      <CardContent className="pt-6">
        <div className="text-base text-foreground mb-6 prose dark:prose-invert max-w-none">
          <MathText>{question.questionText}</MathText>
        </div>

        {question.type === 'multiple_choice' && question.options && (
          <RadioGroup 
            value={selectedAnswer} 
            onValueChange={setSelectedAnswer}
            disabled={isSubmitted}
            className="space-y-3"
          >
            {question.options.map((opt, i) => {
              const letter = String.fromCharCode(65 + i);
              const isOptionSelected = selectedAnswer === opt;
              const isOptionCorrect = isSubmitted && opt === question.correctAnswer;
              const isOptionWrongSelected = isSubmitted && isOptionSelected && !isOptionCorrect;
              
              let borderClass = 'border-border';
              let bgClass = 'bg-background hover:bg-muted/50';
              
              if (isOptionCorrect) {
                borderClass = 'border-emerald-500';
                bgClass = 'bg-emerald-50 dark:bg-emerald-950/20';
              } else if (isOptionWrongSelected) {
                borderClass = 'border-rose-500';
                bgClass = 'bg-rose-50 dark:bg-rose-950/20';
              } else if (isOptionSelected) {
                borderClass = 'border-primary ring-1 ring-primary';
                bgClass = 'bg-primary/5';
              }

              return (
                <div key={i} className="flex items-center space-x-2">
                  <RadioGroupItem value={opt} id={`q${question.id}-opt${i}`} className="peer sr-only" />
                  <Label 
                    htmlFor={`q${question.id}-opt${i}`}
                    className={`flex flex-1 items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${borderClass} ${bgClass}`}
                  >
                    <div className={`w-6 h-6 rounded-md flex items-center justify-center text-sm font-bold shrink-0
                      ${isOptionSelected ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                      {letter}
                    </div>
                    <div className="flex-1 font-medium">
                      <MathText>{opt}</MathText>
                    </div>
                    {isOptionCorrect && <CheckCircle2 className="w-5 h-5 text-emerald-500" />}
                    {isOptionWrongSelected && <XCircle className="w-5 h-5 text-rose-500" />}
                  </Label>
                </div>
              );
            })}
          </RadioGroup>
        )}

        {(question.type === 'short_answer' || question.type === 'calculation') && (
          <div className="space-y-4">
            <Label htmlFor={`q${question.id}-input`} className="text-sm font-medium">Your Answer</Label>
            <div className="relative max-w-sm">
              <Input 
                id={`q${question.id}-input`}
                placeholder="Type your answer here..."
                value={selectedAnswer}
                onChange={(e) => setSelectedAnswer(e.target.value)}
                disabled={isSubmitted}
                className={`py-6 text-lg ${
                  isSubmitted 
                    ? isCorrect 
                      ? 'border-emerald-500 ring-1 ring-emerald-500 bg-emerald-50 dark:bg-emerald-950/20' 
                      : 'border-rose-500 ring-1 ring-rose-500 bg-rose-50 dark:bg-rose-950/20'
                    : ''
                }`}
              />
              {isSubmitted && (
                <div className="absolute right-4 top-1/2 -translate-y-1/2">
                  {isCorrect ? <CheckCircle2 className="w-6 h-6 text-emerald-500" /> : <XCircle className="w-6 h-6 text-rose-500" />}
                </div>
              )}
            </div>
          </div>
        )}

        <AnimatePresence>
          {showHint && !isSubmitted && question.hint && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="mt-6 p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 text-amber-800 dark:text-amber-200 flex gap-3"
            >
              <Lightbulb className="w-5 h-5 shrink-0 mt-0.5 text-amber-500" />
              <div className="text-sm leading-relaxed">
                <span className="font-bold block mb-1">Hint</span>
                <MathText>{question.hint}</MathText>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence>
          {isSubmitted && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 pt-6 border-t"
            >
              <div className={`p-5 rounded-xl border-2 ${isCorrect ? 'bg-emerald-50 dark:bg-emerald-950/20 border-emerald-200' : 'bg-rose-50 dark:bg-rose-950/20 border-rose-200'}`}>
                <h4 className={`font-bold flex items-center gap-2 mb-2 ${isCorrect ? 'text-emerald-700 dark:text-emerald-400' : 'text-rose-700 dark:text-rose-400'}`}>
                  {isCorrect ? 'Excellent! That is correct.' : 'Not quite right.'}
                </h4>
                
                {!isCorrect && (
                  <div className="mb-4">
                    <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Correct Answer:</span>
                    <div className="mt-1 font-medium bg-background border p-3 rounded-lg inline-block">
                      <MathText>{question.correctAnswer}</MathText>
                    </div>
                  </div>
                )}
                
                <div className="space-y-1">
                  <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Explanation:</span>
                  <div className="text-foreground prose dark:prose-invert max-w-none text-sm leading-relaxed">
                    <MathText>{question.explanation}</MathText>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </CardContent>
      
      <CardFooter className="bg-muted/30 border-t px-6 py-4 flex justify-between items-center">
        {!isSubmitted ? (
          <>
            <Button 
              variant="ghost" 
              onClick={() => setShowHint(!showHint)}
              className="text-amber-600 hover:text-amber-700 hover:bg-amber-100 dark:hover:bg-amber-900/30"
              disabled={!question.hint}
            >
              <Lightbulb className="w-4 h-4 mr-2" />
              {showHint ? 'Hide Hint' : 'Show Hint'}
            </Button>
            
            <Button 
              onClick={handleSubmit} 
              disabled={!selectedAnswer}
              className="hover-elevate-2 font-semibold"
            >
              Check Answer
            </Button>
          </>
        ) : (
          <div className="w-full flex justify-end">
            <Button 
              variant="outline"
              onClick={() => {
                setIsSubmitted(false);
                setSelectedAnswer('');
                setShowHint(false);
              }}
            >
              Try Again
            </Button>
          </div>
        )}
      </CardFooter>
    </Card>
  );
}
