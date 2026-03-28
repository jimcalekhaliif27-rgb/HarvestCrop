import { Download, Check, Share } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { usePWAInstall } from '@/hooks/usePWAInstall';
import { useLanguage } from '@/contexts/LanguageContext';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { useState } from 'react';

interface InstallButtonProps {
  variant?: 'default' | 'compact' | 'banner';
  className?: string;
}

export function InstallButton({ variant = 'default', className }: InstallButtonProps) {
  const { canInstall, isInstalled, isInstalling, isIOS, install } = usePWAInstall();
  const { t, isEthiopicScript } = useLanguage();
  const [showIOSDialog, setShowIOSDialog] = useState(false);

  const handleClick = async () => {
    if (isIOS) {
      setShowIOSDialog(true);
    } else {
      await install();
    }
  };

  // Already installed - show success state
  if (isInstalled) {
    if (variant === 'compact') {
      return (
        <div className="flex items-center gap-1.5 text-success text-sm">
          <Check className="h-4 w-4" />
          <span className={cn(isEthiopicScript && 'font-ethiopic')}>
            {t('home.installed') || 'Installed'}
          </span>
        </div>
      );
    }
    return null;
  }

  // Can't install (not supported or already installed)
  if (!canInstall && !isIOS) {
    return null;
  }

  if (variant === 'compact') {
    return (
      <>
        <Button
          size="sm"
          variant="outline"
          onClick={handleClick}
          disabled={isInstalling}
          className={cn(
            'h-9 gap-2 rounded-xl border-primary/30 text-primary hover:bg-primary hover:text-primary-foreground',
            className
          )}
        >
          <Download className="h-4 w-4" />
          <span className={cn(isEthiopicScript && 'font-ethiopic')}>
            {t('home.cta.install') || 'Install'}
          </span>
        </Button>
        <IOSInstallDialog open={showIOSDialog} onOpenChange={setShowIOSDialog} />
      </>
    );
  }

  if (variant === 'banner') {
    return (
      <>
        <button
          onClick={handleClick}
          disabled={isInstalling}
          className={cn(
            'flex items-center gap-3 w-full p-4 bg-primary/10 hover:bg-primary/15 rounded-2xl transition-all active:scale-98 border border-primary/20',
            className
          )}
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary text-primary-foreground shadow-md">
            <Download className="h-6 w-6" />
          </div>
          <div className="flex-1 text-left">
            <p className={cn('text-sm font-semibold text-foreground', isEthiopicScript && 'font-ethiopic')}>
              {t('home.cta.install')}
            </p>
            <p className="text-xs text-muted-foreground">
              {t('install.description') || 'Add to home screen for offline use'}
            </p>
          </div>
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <Download className="h-5 w-5" />
          </div>
        </button>
        <IOSInstallDialog open={showIOSDialog} onOpenChange={setShowIOSDialog} />
      </>
    );
  }

  // Default full-width button
  return (
    <>
      <Button
        size="lg"
        onClick={handleClick}
        disabled={isInstalling}
        className={cn(
          'w-full h-14 text-base font-semibold rounded-2xl shadow-lg gap-3',
          className
        )}
      >
        <Download className="h-5 w-5" />
        <span className={cn(isEthiopicScript && 'font-ethiopic')}>
          {isInstalling ? (t('common.loading') || 'Installing...') : (t('home.cta.install') || 'Install App')}
        </span>
      </Button>
      <IOSInstallDialog open={showIOSDialog} onOpenChange={setShowIOSDialog} />
    </>
  );
}

function IOSInstallDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { t, isEthiopicScript } = useLanguage();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-3xl">
        <DialogHeader>
          <DialogTitle className={cn('text-center', isEthiopicScript && 'font-ethiopic')}>
            {t('install.ios.title') || 'Install CropCare'}
          </DialogTitle>
          <DialogDescription className="text-center">
            {t('install.ios.description') || 'Follow these steps to install on your iPhone:'}
          </DialogDescription>
        </DialogHeader>
        
        <div className="space-y-4 py-4">
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold">
              1
            </div>
            <div>
              <p className="font-medium">{t('install.ios.step1') || 'Tap the Share button'}</p>
              <div className="flex items-center gap-2 mt-1 text-muted-foreground text-sm">
                <Share className="h-4 w-4" />
                <span>at the bottom of Safari</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold">
              2
            </div>
            <div>
              <p className="font-medium">{t('install.ios.step2') || 'Scroll down and tap'}</p>
              <p className="text-muted-foreground text-sm">"Add to Home Screen"</p>
            </div>
          </div>
          
          <div className="flex items-start gap-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground font-bold">
              3
            </div>
            <div>
              <p className="font-medium">{t('install.ios.step3') || 'Tap "Add" to install'}</p>
              <p className="text-muted-foreground text-sm">The app will appear on your home screen</p>
            </div>
          </div>
        </div>

        <Button onClick={() => onOpenChange(false)} className="w-full h-12 rounded-2xl">
          {t('common.ok') || 'Got it'}
        </Button>
      </DialogContent>
    </Dialog>
  );
}
