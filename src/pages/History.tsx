import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { AppShell } from '@/components/AppShell';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Camera, Calendar, Leaf, AlertCircle, History as HistoryIcon } from 'lucide-react';
import { cn, tEnum } from '@/lib/utils';
import { useEffect, useState } from 'react';
import { getDiagnoses, DiagnosisRecord } from '@/lib/db';

export default function History() {
  const { t, isEthiopicScript } = useLanguage();
  const [diagnoses, setDiagnoses] = useState<DiagnosisRecord[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getDiagnoses()
      .then(setDiagnoses)
      .finally(() => setLoading(false));
  }, []);

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-GB', {
      day: 'numeric',
      month: 'short',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date));
  };

  const diseaseConfig: Record<string, string> = {
    healthy: 'bg-success text-success-foreground',
    leaf_blight: 'bg-warning text-warning-foreground',
    rust: 'bg-warning text-warning-foreground',
    powdery_mildew: 'bg-warning text-warning-foreground',
    bacterial_wilt: 'bg-destructive text-destructive-foreground',
    unknown: 'bg-muted text-muted-foreground',
  };

  return (
    <AppShell title={t('history.title')}>
      <div className="app-container py-6 md:py-8">
        {loading ? (
          <div className="py-20 text-center">
            <div className="flex h-16 w-16 mx-auto items-center justify-center rounded-2xl bg-primary/10 mb-4 animate-pulse">
              <HistoryIcon className="h-8 w-8 text-primary" />
            </div>
            <p className={cn('text-muted-foreground', isEthiopicScript && 'font-ethiopic')}>
              {t('common.loading')}
            </p>
          </div>
        ) : diagnoses.length === 0 ? (
          <div className="py-16 text-center">
            <div className="flex h-20 w-20 mx-auto items-center justify-center rounded-3xl bg-muted/50 mb-5">
              <AlertCircle className="h-10 w-10 text-muted-foreground/50" />
            </div>
            <h3 className={cn(
              'text-lg font-semibold mb-2',
              isEthiopicScript && 'font-ethiopic'
            )}>
              No diagnoses yet
            </h3>
            <p className={cn(
              'text-sm text-muted-foreground mb-6 max-w-xs mx-auto',
              isEthiopicScript && 'font-ethiopic'
            )}>
              {t('history.empty')}
            </p>
            <Button asChild className="h-12 gap-2 rounded-full px-8">
              <Link to="/diagnose">
                <Camera className="h-5 w-5" />
                <span className={cn(isEthiopicScript && 'font-ethiopic')}>
                  {t('nav.scan')}
                </span>
              </Link>
            </Button>
          </div>
        ) : (
          <div className="space-y-3">
            {diagnoses.map((diagnosis) => (
              <Card
                key={diagnosis.id}
                className="overflow-hidden rounded-[1.35rem] border border-border/60 bg-card card-shadow transition-shadow hover:card-shadow-lg active:scale-[0.99]"
              >
                <CardContent className="p-0">
                  <div className="flex gap-4 p-4">
                    {/* Thumbnail */}
                    {diagnosis.imageData && (
                      <div className="relative shrink-0">
                        <img
                          src={diagnosis.imageData}
                          alt="Crop"
                          className="w-20 h-20 rounded-xl object-cover"
                        />
                        <div className="absolute -bottom-1 -right-1 flex h-6 w-6 items-center justify-center rounded-lg bg-primary shadow-sm">
                          <Leaf className="h-3 w-3 text-white" />
                        </div>
                      </div>
                    )}

                    {/* Details */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className={cn(
                          'font-semibold text-base leading-tight',
                          isEthiopicScript && 'font-ethiopic'
                        )}>
                          {tEnum(t, 'disease.', diagnosis.disease)}
                        </h3>
                        <Badge
                          className={cn(
                            'shrink-0 text-xs px-2 py-1 rounded-lg font-bold',
                            diseaseConfig[diagnosis.disease] || diseaseConfig.unknown
                          )}
                        >
                          {Math.round(diagnosis.confidence * 100)}%
                        </Badge>
                      </div>

                      {diagnosis.cropType && diagnosis.cropType !== 'unknown' && (
                        <p className={cn(
                          'text-sm text-muted-foreground mb-2 flex items-center gap-1.5',
                          isEthiopicScript && 'font-ethiopic'
                        )}>
                          <Leaf className="h-3.5 w-3.5 text-primary" />
                          {tEnum(t, 'crop.', diagnosis.cropType)}
                        </p>
                      )}

                      <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{formatDate(diagnosis.createdAt)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </AppShell>
  );
}
