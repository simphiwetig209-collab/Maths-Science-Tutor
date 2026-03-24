import React from 'react';
import { useRoute, Link } from 'wouter';
import { useListTerms, useGetProgress } from '@workspace/api-client-react';
import { LayoutWrapper } from '@/components/layout-wrapper';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { motion } from 'framer-motion';
import { Calendar, CheckCircle2, Play, Trophy, Clock } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function SubjectTerms() {
  const [, params] = useRoute('/subject/:gradeId/:subjectId');
  const gradeId = params?.gradeId;
  const subjectId = params?.subjectId;

  const { data: termsData, isLoading: isLoadingTerms } = useListTerms({ gradeId: gradeId!, subjectId: subjectId! }, { query: { enabled: !!gradeId && !!subjectId } });
  const { data: progressData } = useGetProgress({ gradeId: gradeId!, subjectId: subjectId! }, { query: { enabled: !!gradeId && !!subjectId } });

  const getExamScore = (termId: string) => {
    return progressData?.examScores.find(es => es.termId === termId);
  };

  return (
    <LayoutWrapper title="Curriculum Terms" backUrl={`/grade/${gradeId}`}>
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {isLoadingTerms && [1, 2, 3, 4].map(i => <Skeleton key={i} className="h-[280px] rounded-2xl" />)}
          
          {termsData?.terms.map((term, i) => {
            const score = getExamScore(term.id);
            
            return (
              <motion.div
                key={term.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full border border-border/50 shadow-md hover:shadow-xl transition-all duration-300 rounded-2xl overflow-hidden flex flex-col">
                  <div className="h-2 w-full bg-gradient-to-r from-primary to-accent" />
                  
                  <CardHeader className="pb-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <Badge variant="secondary" className="mb-2 uppercase tracking-widest text-[10px] font-bold">
                          Term {term.number}
                        </Badge>
                        <h3 className="font-display text-2xl font-bold">{term.name}</h3>
                      </div>
                      
                      {score && (
                        <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 text-emerald-700 dark:text-emerald-400 px-3 py-1.5 rounded-lg flex items-center gap-1.5 text-sm font-bold shadow-sm">
                          <Trophy className="w-4 h-4" />
                          {score.percentage}%
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="flex-1 flex flex-col pt-4">
                    <div className="grid grid-cols-2 gap-4 mb-8">
                      <div className="flex items-center gap-2 text-muted-foreground text-sm bg-muted/50 p-3 rounded-xl">
                        <CheckCircle2 className="w-4 h-4 text-primary" />
                        <span className="font-medium text-foreground">{term.topicCount} Topics</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground text-sm bg-muted/50 p-3 rounded-xl">
                        <Clock className="w-4 h-4 text-primary" />
                        <span className="font-medium text-foreground">{term.durationWeeks} Weeks</span>
                      </div>
                    </div>
                    
                    <div className="mt-auto grid grid-cols-2 gap-3">
                      <Link href={`/classwork/${gradeId}/${subjectId}/${term.id}`} className="w-full outline-none">
                        <Button className="w-full hover-elevate-2 h-12 rounded-xl text-base" variant="default">
                          <BookOpenIcon className="w-4 h-4 mr-2" />
                          Classwork
                        </Button>
                      </Link>
                      
                      <Link href={`/exam/${gradeId}/${subjectId}/${term.id}`} className="w-full outline-none">
                        <Button className="w-full border-2 hover:bg-muted h-12 rounded-xl text-base font-semibold" variant="outline">
                          <Play className="w-4 h-4 mr-2 text-primary fill-primary" />
                          Take Exam
                        </Button>
                      </Link>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            );
          })}
        </div>
      </div>
    </LayoutWrapper>
  );
}

// Inline quick icon
function BookOpenIcon(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
      <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
    </svg>
  )
}
