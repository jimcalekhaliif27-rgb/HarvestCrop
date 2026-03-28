import { useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';
import { AppShell } from '@/components/AppShell';
import { Button } from '@/components/ui/button';
import { Home } from 'lucide-react';

export default function NotFound() {
  const location = useLocation();

  useEffect(() => {
    console.error('404 Error: User attempted to access non-existent route:', location.pathname);
  }, [location.pathname]);

  return (
    <AppShell title="Not Found" hideNav>
      <div className="app-container py-20 text-center md:py-28">
        <div className="text-6xl font-bold text-muted-foreground/30 mb-4">404</div>
        <h1 className="text-xl font-semibold mb-2">Page Not Found</h1>
        <p className="text-muted-foreground mb-8">
          The page you're looking for doesn't exist.
        </p>
        <Button asChild className="h-12 gap-2 rounded-2xl px-8">
          <Link to="/">
            <Home className="h-5 w-5" />
            Go Home
          </Link>
        </Button>
      </div>
    </AppShell>
  );
}
