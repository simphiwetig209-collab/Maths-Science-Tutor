import { Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";

// Pages
import Home from "@/pages/home";
import GradeSubjects from "@/pages/grade-subjects";
import SubjectTerms from "@/pages/subject-terms";
import Classwork from "@/pages/classwork";
import Exam from "@/pages/exam";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/grade/:gradeId" component={GradeSubjects} />
      <Route path="/subject/:gradeId/:subjectId" component={SubjectTerms} />
      <Route path="/classwork/:gradeId/:subjectId/:termId" component={Classwork} />
      <Route path="/exam/:gradeId/:subjectId/:termId" component={Exam} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
