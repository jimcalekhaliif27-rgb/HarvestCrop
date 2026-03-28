import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { AppShell } from '@/components/AppShell';
import { getFarmerProfile, FarmerProfile } from '@/lib/db';
import {
  regionalData,
  advisoryTranslations,
  calculateRiskLevel,
  generateConditionAdvisory,
} from '@/lib/regionalAdvisory';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  AlertTriangle,
  Leaf,
  Thermometer,
  Bug,
  MapPin,
  Camera,
  User,
  ShieldAlert,
  CloudRain,
} from 'lucide-react';
import { cn, tEnum } from '@/lib/utils';

export default function Dashboard() {
  const { t, language, isEthiopicScript } = useLanguage();
  const [profile, setProfile] = useState<FarmerProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getFarmerProfile().then((data) => {
      setProfile(data || null);
      setLoading(false);
    });
  }, []);

  const ta = (key: keyof typeof advisoryTranslations) => {
    return advisoryTranslations[key][language] || advisoryTranslations[key]['en'];
  };

  if (loading) {
    return (
      <AppShell title={ta('advisory.title')}>
        <div className="py-20 text-center">
          <div className="h-10 w-10 mx-auto border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </AppShell>
    );
  }

  if (!profile) {
    return (
      <AppShell title={ta('advisory.title')}>
        <div className="px-4 py-16 text-center">
          <div className="flex h-20 w-20 mx-auto items-center justify-center rounded-3xl bg-warning/10 mb-5">
            <User className="h-10 w-10 text-warning" />
          </div>
          <h2 className={cn('text-lg font-semibold mb-3', isEthiopicScript && 'font-ethiopic')}>
            {ta('advisory.noProfile')}
          </h2>
          <Button asChild className="h-12 px-6 rounded-xl">
            <Link to="/profile">{t('home.cta.start')}</Link>
          </Button>
        </div>
      </AppShell>
    );
  }

  const regionData = regionalData[profile.region];
  const riskLevel = calculateRiskLevel(
    profile.region,
    profile.season,
    profile.rainfall,
    profile.temperature
  );
  const conditionAdvisory = generateConditionAdvisory(
    profile.region,
    profile.season,
    profile.rainfall,
    profile.temperature,
    language
  );

  const riskColors: Record<string, string> = {
    high: 'bg-destructive text-white',
    medium: 'bg-warning text-white',
    low: 'bg-success text-white',
  };

  return (
    <AppShell title={ta('advisory.title')}>
      <div className="app-container space-y-4 py-6 md:py-8">
        {/* Location Badge */}
        <div className="flex flex-wrap gap-2">
          <Badge variant="outline" className="gap-1.5 py-1.5 px-3 rounded-lg">
            <MapPin className="h-3.5 w-3.5" />
            {tEnum(t, 'region.', profile.region)}
          </Badge>
          <Badge variant="outline" className="gap-1.5 py-1.5 px-3 rounded-lg">
            <Leaf className="h-3.5 w-3.5" />
            {tEnum(t, 'crop.', profile.cropType)}
          </Badge>
          <Badge variant="outline" className="gap-1.5 py-1.5 px-3 rounded-lg">
            <CloudRain className="h-3.5 w-3.5" />
            {tEnum(t, 'season.', profile.season)}
          </Badge>
        </div>

        {/* Risk Alert Card */}
        <Card className={cn('overflow-hidden rounded-[1.5rem] border-0 shadow-sm', riskColors[riskLevel])}>
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-2">
              <ShieldAlert className="h-5 w-5" />
              <span className="font-semibold">
                {ta('advisory.riskLevel')}: {ta(`advisory.${riskLevel}` as keyof typeof advisoryTranslations)}
              </span>
            </div>
            <p className={cn('text-sm opacity-90', isEthiopicScript && 'font-ethiopic')}>
              {conditionAdvisory}
            </p>
          </CardContent>
        </Card>

        {/* Advisory Cards */}
        {regionData && (
          <div className="space-y-3">
            {/* Disease Risks */}
            <Card className="rounded-[1.5rem] border border-border/60 bg-card card-shadow">
              <CardContent className="p-4">
                <div className="flex items-center gap-3 mb-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-destructive/10">
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                  </div>
                  <h3 className={cn('font-semibold text-sm', isEthiopicScript && 'font-ethiopic')}>
                    {ta('advisory.diseaseRisks')}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {regionData.diseases.map((disease) => (
                    <Badge key={disease} variant="secondary" className="rounded-lg text-xs">
                      {tEnum(t, 'disease.', disease)}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Climate & Pest Row */}
            <div className="grid grid-cols-2 gap-3">
              <Card className="rounded-[1.5rem] border border-border/60 bg-card card-shadow">
                <CardContent className="p-4">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-warning/10 mb-2">
                    <Thermometer className="h-4 w-4 text-warning" />
                  </div>
                  <h4 className="text-xs font-medium text-muted-foreground mb-1">Climate</h4>
                  <p className="text-sm font-medium line-clamp-2">
                    {regionData.climateRisks[0]?.replace(/_/g, ' ')}
                  </p>
                </CardContent>
              </Card>

              <Card className="rounded-[1.5rem] border border-border/60 bg-card card-shadow">
                <CardContent className="p-4">
                  <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-xl bg-warning/15">
                    <Bug className="h-4 w-4 text-warning" />
                  </div>
                  <h4 className="text-xs font-medium text-muted-foreground mb-1">Pests</h4>
                  <p className="text-sm font-medium line-clamp-2">
                    {regionData.commonPests[0]?.replace(/_/g, ' ')}
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        )}

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3 pt-2">
          <Button asChild className="h-12 rounded-xl gap-2">
            <Link to="/diagnose">
              <Camera className="h-4 w-4" />
              <span className={cn(isEthiopicScript && 'font-ethiopic')}>
                {t('nav.diagnose')}
              </span>
            </Link>
          </Button>
          <Button asChild variant="outline" className="h-12 rounded-xl gap-2">
            <Link to="/profile">
              <User className="h-4 w-4" />
              <span className={cn(isEthiopicScript && 'font-ethiopic')}>
                {t('nav.profile')}
              </span>
            </Link>
          </Button>
        </div>
      </div>
    </AppShell>
  );
}
