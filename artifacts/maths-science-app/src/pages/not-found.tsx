import { Link } from "wouter";
import { LayoutWrapper } from "@/components/layout-wrapper";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <LayoutWrapper hideHeader>
      <div className="flex items-center justify-center min-h-screen bg-background text-foreground px-4 text-center">
        <div>
          <h1 className="text-8xl font-display font-bold text-primary mb-4">404</h1>
          <h2 className="text-2xl font-bold mb-4">Page Not Found</h2>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            The page you are looking for doesn't exist or has been moved.
          </p>
          <Link href="/">
            <Button size="lg" className="rounded-xl hover-elevate">
              Return to Dashboard
            </Button>
          </Link>
        </div>
      </div>
    </LayoutWrapper>
  );
}
