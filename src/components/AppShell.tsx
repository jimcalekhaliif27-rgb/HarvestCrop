import { ReactNode } from 'react';
import { BottomNav } from './BottomNav';
import { TopBar } from './TopBar';
import { ScanFab } from './ScanFab';
import { DesktopSidebar } from './DesktopSidebar';
import { cn } from '@/lib/utils';

interface AppShellProps {
  children: ReactNode;
  title?: string;
  showBack?: boolean;
  showLogo?: boolean;
  transparentHeader?: boolean;
  hideNav?: boolean;
}

export function AppShell({
  children,
  title,
  showBack = false,
  showLogo = false,
  transparentHeader = false,
  hideNav = false,
}: AppShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background overflow-x-hidden">
      {!hideNav && <DesktopSidebar />}
      <div
        className={cn(
          'flex min-h-screen min-w-0 flex-1 flex-col',
          !hideNav && 'lg:pl-64',
        )}
      >
        <TopBar
          title={title}
          showBack={showBack}
          showLogo={showLogo}
          transparent={transparentHeader}
        />

        <main
          className={cn(
            'relative flex min-h-0 flex-1 flex-col',
            !hideNav &&
              'pb-[7.5rem] sm:pb-32 lg:pb-8',
          )}
        >
          {children}
        </main>

        {!hideNav && (
          <>
            <div className="lg:hidden">
              <ScanFab />
            </div>
            <div className="lg:hidden">
              <BottomNav />
            </div>
          </>
        )}
      </div>
    </div>
  );
}
