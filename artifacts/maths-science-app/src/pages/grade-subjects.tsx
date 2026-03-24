import React from 'react';
import { useRoute, Link } from 'wouter';
import { useListSubjects, useListGrades } from '@workspace/api-client-react';
import { LayoutWrapper } from '@/components/layout-wrapper';
import { Card, CardContent } from '@/components/ui/card';
import { motion } from 'framer-motion';
import { Calculator, FlaskConical, ArrowRight } from 'lucide-react';
import { Skeleton } from '@/components/ui/skeleton';

export default function GradeSubjects() {
  const [, params] = useRoute('/grade/:gradeId');
  const gradeId = params?.gradeId;

  const { data: gradesData } = useListGrades();
  const { data: subjectsData, isLoading } = useListSubjects({ gradeId });

  const currentGrade = gradesData?.grades.find(g => g.id === gradeId);

  const getSubjectIcon = (name: string) => {
    if (name.toLowerCase().includes('math')) return <Calculator className="w-10 h-10" />;
    return <FlaskConical className="w-10 h-10" />;
  };

  const getSubjectStyle = (name: string) => {
    if (name.toLowerCase().includes('math')) {
      return "math-card-gradient";
    }
    return "science-card-gradient";
  };

  return (
    <LayoutWrapper title={currentGrade?.name || 'Subjects'} backUrl="/">
      <div className="container mx-auto px-4 py-12 max-w-5xl">
        <div className="mb-10 text-center">
          <h2 className="font-display text-3xl md:text-4xl font-bold mb-4">Choose your subject</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Select a subject to dive into the term curriculum, practice with classwork, or test yourself with an exam.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {isLoading && [1, 2].map(i => <Skeleton key={i} className="h-64 rounded-3xl" />)}
          
          {subjectsData?.subjects.map((subject, i) => (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="h-full"
            >
              <Link href={`/subject/${gradeId}/${subject.id}`} className="block h-full outline-none">
                <Card className={`h-full border-0 rounded-3xl overflow-hidden group hover-elevate-2 transition-all duration-300 ${getSubjectStyle(subject.name)} relative`}>
                  
                  {/* Decorative faint pattern */}
                  <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-white to-transparent mix-blend-overlay" />
                  
                  <CardContent className="p-8 md:p-10 flex flex-col h-full relative z-10">
                    <div className="bg-white/20 backdrop-blur-md w-20 h-20 rounded-2xl flex items-center justify-center mb-8 text-white shadow-inner">
                      {getSubjectIcon(subject.name)}
                    </div>
                    
                    <h3 className="font-display text-3xl font-bold text-white mb-4">{subject.name}</h3>
                    
                    <div className="mt-auto flex items-center justify-between text-white/90 font-medium">
                      <span>View terms & topics</span>
                      <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-colors duration-300">
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </LayoutWrapper>
  );
}
