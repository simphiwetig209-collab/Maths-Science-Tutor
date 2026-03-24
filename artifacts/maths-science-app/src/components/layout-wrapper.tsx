import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'wouter';
import { BookOpen, ChevronLeft } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface LayoutWrapperProps {
  children: React.ReactNode;
  title?: string;
  backUrl?: string;
  backLabel?: string;
  hideHeader?: boolean;
}

export function LayoutWrapper({ 
  children, 
  title, 
  backUrl, 
  backLabel = 'Back',
  hideHeader = false 
}: LayoutWrapperProps) {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      {!hideHeader && (
        <header className="sticky top-0 z-50 w-full border-b bg-background/80 backdrop-blur-md">
          <div className="container mx-auto px-4 h-16 flex items-center justify-between">
            <div className="flex items-center gap-4">
              {backUrl && (
                <Link href={backUrl} className="text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 font-medium">
                  <ChevronLeft className="w-5 h-5" />
                  <span className="hidden sm:inline">{backLabel}</span>
                </Link>
              )}
              {title ? (
                <h1 className="font-display text-xl md:text-2xl font-bold">{title}</h1>
              ) : (
                <Link href="/" className="flex items-center gap-2 text-primary font-display font-bold text-xl hover:opacity-80 transition-opacity">
                  <div className="bg-primary text-primary-foreground p-1.5 rounded-lg">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  IgniteEd
                </Link>
              )}
            </div>
            <div className="flex items-center gap-2">
              <div className="h-8 w-8 rounded-full bg-secondary flex items-center justify-center font-bold text-sm text-secondary-foreground border">
                JD
              </div>
            </div>
          </div>
        </header>
      )}
      
      <main className="flex-1 flex flex-col">
        <motion.div 
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="flex-1 flex flex-col"
        >
          {children}
        </motion.div>
      </main>
    </div>
  );
}
