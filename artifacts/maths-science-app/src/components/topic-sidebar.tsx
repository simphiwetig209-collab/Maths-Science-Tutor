import React from 'react';
import { 
  Sidebar, 
  SidebarContent, 
  SidebarGroup, 
  SidebarGroupContent, 
  SidebarGroupLabel, 
  SidebarMenu, 
  SidebarMenuButton, 
  SidebarMenuItem,
  SidebarHeader
} from "@/components/ui/sidebar";
import { Topic } from "@workspace/api-client-react";
import { CheckCircle2, Circle, BookText } from 'lucide-react';
import { Link } from 'wouter';
import { Button } from './ui/button';

interface TopicSidebarProps {
  topics: Topic[];
  selectedTopicId: string | null;
  onSelectTopic: (id: string) => void;
  termName: string;
  backUrl: string;
}

export function TopicSidebar({ topics, selectedTopicId, onSelectTopic, termName, backUrl }: TopicSidebarProps) {
  const completedCount = topics.filter(t => t.completed).length;
  const progressPercent = topics.length > 0 ? Math.round((completedCount / topics.length) * 100) : 0;

  return (
    <Sidebar>
      <SidebarHeader className="border-b px-4 py-4">
        <Link href={backUrl} className="w-full">
          <Button variant="outline" className="w-full justify-start text-muted-foreground mb-4">
             Back to Term
          </Button>
        </Link>
        <div>
          <h2 className="font-display font-bold text-lg leading-tight">{termName}</h2>
          <div className="mt-3 flex items-center gap-2">
            <div className="flex-1 h-2 bg-secondary rounded-full overflow-hidden">
              <div 
                className="h-full bg-primary rounded-full transition-all duration-500" 
                style={{ width: `${progressPercent}%` }}
              />
            </div>
            <span className="text-xs font-medium text-muted-foreground">{progressPercent}%</span>
          </div>
        </div>
      </SidebarHeader>
      
      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel className="text-xs font-semibold tracking-wider uppercase mt-2">
            Topics
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {topics.map((topic) => (
                <SidebarMenuItem key={topic.id}>
                  <SidebarMenuButton 
                    isActive={selectedTopicId === topic.id}
                    onClick={() => onSelectTopic(topic.id)}
                    className="h-auto py-3 items-start hover-elevate transition-all"
                  >
                    <div className="mt-0.5 mr-2 shrink-0">
                      {topic.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-primary" />
                      ) : (
                        <Circle className="w-5 h-5 text-muted-foreground" />
                      )}
                    </div>
                    <div className="flex flex-col gap-1 overflow-hidden">
                      <span className={`font-medium text-sm leading-snug whitespace-normal ${selectedTopicId === topic.id ? 'text-foreground' : 'text-muted-foreground'}`}>
                        {topic.name}
                      </span>
                      <div className="flex items-center gap-1 text-[10px] text-muted-foreground">
                        <BookText className="w-3 h-3" />
                        {topic.questionCount} exercises
                      </div>
                    </div>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
