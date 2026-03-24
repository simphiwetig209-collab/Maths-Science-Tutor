import React from 'react';
import { LayoutWrapper } from '@/components/layout-wrapper';
import { useListGrades } from '@workspace/api-client-react';
import { Card, CardContent } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Link } from 'wouter';
import { motion } from 'framer-motion';
import { GraduationCap, ArrowRight, Sparkles } from 'lucide-react';

export default function Home() {
  const { data, isLoading, error } = useListGrades();

  return (
    <LayoutWrapper hideHeader>
      <div className="flex-1 flex flex-col items-center justify-center px-4 py-12 md:py-24 relative overflow-hidden bg-slate-50 dark:bg-background">
        
        {/* Decorative background elements */}
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-accent/20 blur-[100px] rounded-full pointer-events-none" />
        
        <div className="max-w-4xl w-full mx-auto text-center z-10">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: "backOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-primary/10 text-primary font-medium text-sm mb-6 border border-primary/20">
              <Sparkles className="w-4 h-4" />
              CAPS Curriculum Aligned
            </div>
            <h1 className="font-display text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-foreground">
              Master <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">Maths</span> & <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 to-pink-500">Science</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-12 max-w-2xl mx-auto leading-relaxed">
              Interactive classwork, step-by-step solutions, and timed exams designed to help South African students ace their finals.
            </p>
          </motion.div>

          <h2 className="text-lg font-semibold text-muted-foreground uppercase tracking-widest mb-8">Select Your Grade</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {isLoading && [1, 2, 3].map(i => (
              <Skeleton key={i} className="h-[200px] rounded-2xl" />
            ))}
            
            {error && (
              <div className="col-span-3 text-destructive bg-destructive/10 p-4 rounded-lg">
                Failed to load grades. Please make sure the API is running.
              </div>
            )}
            
            {data?.grades.map((grade, i) => (
              <motion.div
                key={grade.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 + 0.3 }}
              >
                <Link href={`/grade/${grade.id}`} className="block h-full outline-none">
                  <Card className="h-full border-2 border-transparent hover:border-primary/50 transition-all duration-300 hover-elevate-2 bg-card group overflow-hidden relative rounded-2xl">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-[100px] -z-10 transition-transform group-hover:scale-110" />
                    
                    <CardContent className="p-8 flex flex-col items-center justify-center h-full text-center">
                      <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform duration-300">
                        <GraduationCap className="w-8 h-8" />
                      </div>
                      <h3 className="font-display text-2xl font-bold mb-2 text-foreground">{grade.name}</h3>
                      <p className="text-muted-foreground text-sm flex items-center justify-center gap-1 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                        View Subjects <ArrowRight className="w-4 h-4" />
                      </p>
                    </CardContent>
                  </Card>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </LayoutWrapper>
  );
}
