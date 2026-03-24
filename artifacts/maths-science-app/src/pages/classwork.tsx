import React, { useState, useEffect } from 'react';
import { useRoute } from 'wouter';
import { 
  useListTopics, 
  useGetTopic,
  useSaveProgress
} from '@workspace/api-client-react';
import { SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar';
import { TopicSidebar } from '@/components/topic-sidebar';
import { MathText } from '@/components/math-text';
import { PracticeQuestion } from '@/components/practice-question';
import { Skeleton } from '@/components/ui/skeleton';
import { 
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Lightbulb, Info, BookOpen, Calculator, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

export default function Classwork() {
  const [, params] = useRoute('/classwork/:gradeId/:subjectId/:termId');
  const gradeId = params?.gradeId;
  const subjectId = params?.subjectId;
  const termId = params?.termId;
  const { toast } = useToast();

  const { data: topicsData, isLoading: isLoadingTopics } = useListTopics(
    { termId: termId! }, 
    { query: { enabled: !!termId } }
  );

  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  // Auto-select first topic when loaded
  useEffect(() => {
    if (topicsData?.topics.length && !selectedTopicId) {
      setSelectedTopicId(topicsData.topics[0].id);
    }
  }, [topicsData, selectedTopicId]);

  const { data: topicDetail, isLoading: isLoadingDetail } = useGetTopic(
    selectedTopicId!, 
    { query: { enabled: !!selectedTopicId } }
  );

  const saveProgressMutation = useSaveProgress();

  const handleMarkComplete = () => {
    if (!selectedTopicId || !gradeId || !subjectId) return;
    
    saveProgressMutation.mutate({
      data: {
        gradeId,
        subjectId,
        topicId: selectedTopicId,
        completed: true
      }
    }, {
      onSuccess: () => {
        toast({
          title: "Topic Completed!",
          description: "Your progress has been saved.",
        });
      }
    });
  };

  const sidebarStyle = {
    "--sidebar-width": "20rem",
    "--sidebar-width-icon": "4rem",
  } as React.CSSProperties;

  if (isLoadingTopics && !topicsData) {
    return <div className="h-screen flex items-center justify-center"><Skeleton className="w-64 h-64 rounded-full" /></div>;
  }

  return (
    <SidebarProvider style={sidebarStyle}>
      <div className="flex h-screen w-full bg-background overflow-hidden">
        <TopicSidebar 
          topics={topicsData?.topics || []} 
          selectedTopicId={selectedTopicId} 
          onSelectTopic={setSelectedTopicId}
          termName="Term Classwork" // In real app, fetch term details to get name
          backUrl={`/subject/${gradeId}/${subjectId}`}
        />
        
        <div className="flex-1 flex flex-col min-w-0">
          <header className="h-16 flex items-center gap-4 px-6 border-b bg-background/95 backdrop-blur z-10 shrink-0">
            <SidebarTrigger data-testid="button-sidebar-toggle" />
            <div className="w-px h-6 bg-border mx-2" />
            <h1 className="font-display font-bold text-xl truncate">
              {topicDetail?.name || 'Select a topic'}
            </h1>
          </header>
          
          <main className="flex-1 overflow-y-auto p-4 md:p-8 lg:p-12 scroll-smooth">
            <div className="max-w-4xl mx-auto pb-24">
              
              {isLoadingDetail ? (
                <div className="space-y-8">
                  <Skeleton className="h-12 w-3/4" />
                  <Skeleton className="h-32 w-full" />
                  <Skeleton className="h-64 w-full" />
                </div>
              ) : topicDetail ? (
                <div className="animate-in fade-in slide-in-from-bottom-4 duration-500">
                  
                  {/* Header */}
                  <div className="mb-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-semibold mb-4">
                      <BookOpen className="w-4 h-4" />
                      Topic {topicDetail.order}
                    </div>
                    <h2 className="font-display text-4xl md:text-5xl font-bold mb-6 text-foreground">
                      {topicDetail.name}
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                      {topicDetail.summary}
                    </p>
                  </div>

                  {/* Formulas Section */}
                  {topicDetail.keyFormulas.length > 0 && (
                    <Card className="mb-10 border-primary/20 bg-primary/5 shadow-none">
                      <CardHeader className="pb-2">
                        <CardTitle className="flex items-center gap-2 text-primary font-display">
                          <Calculator className="w-5 h-5" />
                          Key Formulas
                        </CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {topicDetail.keyFormulas.map((f, i) => (
                            <div key={i} className="bg-background rounded-xl p-4 border shadow-sm">
                              <span className="text-xs font-bold uppercase text-muted-foreground mb-2 block">{f.name}</span>
                              <MathText block>{f.expression}</MathText>
                              <span className="text-sm text-muted-foreground mt-2 block">{f.description}</span>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  {/* Tips Section */}
                  {topicDetail.tips.length > 0 && (
                    <div className="mb-10 p-6 bg-amber-50 dark:bg-amber-950/20 rounded-2xl border border-amber-200 dark:border-amber-900/50 flex gap-4">
                      <Lightbulb className="w-8 h-8 text-amber-500 shrink-0" />
                      <div>
                        <h3 className="font-bold text-amber-800 dark:text-amber-500 mb-2">Tips & Tricks</h3>
                        <ul className="space-y-2 text-amber-900/80 dark:text-amber-200/80 list-disc pl-4 marker:text-amber-400">
                          {topicDetail.tips.map((tip, i) => (
                            <li key={i}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}

                  {/* Worked Examples */}
                  {topicDetail.workedExamples.length > 0 && (
                    <div className="mb-12">
                      <h3 className="font-display text-2xl font-bold mb-6 flex items-center gap-2">
                        <Info className="w-6 h-6 text-primary" />
                        Worked Examples
                      </h3>
                      <Accordion type="single" collapsible className="w-full space-y-4">
                        {topicDetail.workedExamples.map((ex) => (
                          <AccordionItem key={ex.id} value={ex.id} className="border rounded-2xl px-2 bg-card overflow-hidden">
                            <AccordionTrigger className="px-4 py-4 hover:no-underline hover:bg-muted/30 rounded-xl transition-colors text-left">
                              <span className="font-medium text-lg"><MathText>{ex.problem}</MathText></span>
                            </AccordionTrigger>
                            <AccordionContent className="px-4 pb-6 pt-2">
                              <div className="space-y-6 pl-4 border-l-2 border-primary/20 ml-2 mt-4">
                                {ex.steps.map((step) => (
                                  <div key={step.stepNumber} className="relative">
                                    <div className="absolute -left-[25px] top-0 w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold border border-primary/30">
                                      {step.stepNumber}
                                    </div>
                                    <div className="pl-4">
                                      <p className="text-sm font-medium text-muted-foreground mb-2">{step.description}</p>
                                      <MathText block>{step.expression}</MathText>
                                      <p className="text-sm text-foreground mt-2">{step.explanation}</p>
                                    </div>
                                  </div>
                                ))}
                                <div className="relative pt-4">
                                  <div className="absolute -left-[25px] top-4 w-6 h-6 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-xs font-bold border border-emerald-200">
                                    <CheckCircle2 className="w-4 h-4" />
                                  </div>
                                  <div className="pl-4">
                                    <p className="text-sm font-bold text-emerald-600 dark:text-emerald-400 mb-2 uppercase tracking-wide">Final Answer</p>
                                    <div className="bg-emerald-50 dark:bg-emerald-950/20 border border-emerald-200 dark:border-emerald-800 p-4 rounded-xl inline-block">
                                      <MathText className="font-bold text-lg">{ex.finalAnswer}</MathText>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </AccordionContent>
                          </AccordionItem>
                        ))}
                      </Accordion>
                    </div>
                  )}

                  {/* Practice Questions */}
                  {topicDetail.questions.length > 0 && (
                    <div className="mb-12">
                      <div className="flex items-center justify-between mb-6">
                        <h3 className="font-display text-2xl font-bold">Practice Questions</h3>
                        <span className="text-sm font-medium bg-secondary px-3 py-1 rounded-full text-secondary-foreground">
                          {topicDetail.questions.length} Questions
                        </span>
                      </div>
                      
                      <div className="space-y-6">
                        {topicDetail.questions.map((q, index) => (
                          <PracticeQuestion key={q.id} question={q} index={index} />
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Mark Complete */}
                  <div className="flex justify-center mt-12 mb-8">
                    <Button 
                      size="lg" 
                      className="px-8 py-6 text-lg rounded-2xl hover-elevate shadow-xl shadow-primary/20"
                      onClick={handleMarkComplete}
                      disabled={saveProgressMutation.isPending}
                    >
                      <CheckCircle2 className="w-6 h-6 mr-2" />
                      Mark Topic as Completed
                    </Button>
                  </div>

                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-[50vh] text-muted-foreground text-center">
                  <BookOpen className="w-16 h-16 mb-4 opacity-20" />
                  <h3 className="text-xl font-medium">Select a topic from the sidebar</h3>
                  <p className="text-sm mt-2">Choose a topic to begin learning and practicing.</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </SidebarProvider>
  );
}
