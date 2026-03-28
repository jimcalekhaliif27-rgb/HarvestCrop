import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { TranslationKey } from '@/lib/i18n/translations';
import { AppShell } from '@/components/AppShell';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { saveFarmerProfile, getFarmerProfile } from '@/lib/db';
import { toast } from 'sonner';
import { User, Leaf, Cloud, ChevronLeft, ChevronRight, Check, MapPin } from 'lucide-react';
import { cn } from '@/lib/utils';

const steps = ['info', 'farm', 'climate'] as const;

export default function FarmerProfile() {
  const { t, isEthiopicScript } = useLanguage();
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    region: '',
    zone: '',
    village: '',
    cropType: '',
    growthStage: '',
    farmSize: '',
    irrigation: '',
    rainfall: '',
    temperature: '',
    season: '',
  });

  useEffect(() => {
    getFarmerProfile().then((profile) => {
      if (profile) {
        setFormData({
          name: profile.name,
          phone: profile.phone || '',
          region: profile.region,
          zone: profile.zone,
          village: profile.village || '',
          cropType: profile.cropType,
          growthStage: profile.growthStage,
          farmSize: profile.farmSize,
          irrigation: profile.irrigation,
          rainfall: profile.rainfall,
          temperature: profile.temperature,
          season: profile.season,
        });
      }
    });
  }, []);

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleSave = async () => {
    setLoading(true);
    try {
      await saveFarmerProfile(formData);
      toast.success(t('common.success'));
      navigate('/diagnose');
    } catch {
      toast.error(t('common.error'));
    } finally {
      setLoading(false);
    }
  };

  const regions = ['oromia', 'amhara', 'snnpr', 'tigray', 'sidama', 'somali', 'afar'];
  const crops = ['maize', 'wheat', 'teff', 'tomato', 'potato', 'sorghum', 'barley', 'coffee'];
  const stages = ['seedling', 'vegetative', 'flowering', 'fruiting'];

  const stepIcons = [User, Leaf, Cloud];
  const stepLabels = [t('profile.step.info'), t('profile.step.farm'), t('profile.step.climate')];

  return (
    <AppShell title={t('profile.title')}>
      <div className="app-container space-y-5 py-6 md:py-8">
        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-1">
          {steps.map((_, index) => {
            const Icon = stepIcons[index];
            const isActive = index === currentStep;
            const isCompleted = index < currentStep;

            return (
              <div key={index} className="flex items-center">
                <button
                  onClick={() => setCurrentStep(index)}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-xl transition-all',
                    isActive && 'bg-primary text-primary-foreground shadow-md',
                    isCompleted && 'bg-primary/20 text-primary',
                    !isActive && !isCompleted && 'bg-muted text-muted-foreground'
                  )}
                >
                  {isCompleted ? (
                    <Check className="h-4 w-4" />
                  ) : (
                    <Icon className="h-4 w-4" />
                  )}
                  <span className="text-xs font-medium hidden sm:inline">
                    {stepLabels[index]}
                  </span>
                </button>
                {index < steps.length - 1 && (
                  <div className="w-6 h-0.5 bg-border mx-1" />
                )}
              </div>
            );
          })}
        </div>

        {/* Step Content */}
        <Card className="rounded-[1.5rem] border border-border/60 bg-card card-shadow-lg">
          <CardContent className="p-5 space-y-4">
            {/* Step 1: Farmer Info */}
            {currentStep === 0 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                    <User className="h-5 w-5 text-primary" />
                  </div>
                  <h3 className={cn('font-semibold', isEthiopicScript && 'font-ethiopic')}>
                    {t('profile.step.info')}
                  </h3>
                </div>
                
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block">{t('profile.name')}</Label>
                  <Input
                    value={formData.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    className="h-11 rounded-xl"
                    placeholder={t('profile.name')}
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block">{t('profile.phone')}</Label>
                  <Input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => updateField('phone', e.target.value)}
                    className="h-11 rounded-xl"
                    placeholder="+251..."
                  />
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block flex items-center gap-1">
                    <MapPin className="h-3.5 w-3.5" />
                    {t('profile.region')}
                  </Label>
                  <Select value={formData.region} onValueChange={(v) => updateField('region', v)}>
                    <SelectTrigger className="h-11 rounded-xl">
                      <SelectValue placeholder="Select region" />
                    </SelectTrigger>
                    <SelectContent>
                      {regions.map((r) => (
                        <SelectItem key={r} value={r}>
                          {t(`region.${r}` as TranslationKey)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label className="text-xs text-muted-foreground mb-1.5 block">{t('profile.zone')}</Label>
                  <Input
                    value={formData.zone}
                    onChange={(e) => updateField('zone', e.target.value)}
                    className="h-11 rounded-xl"
                    placeholder="Enter zone/woreda"
                  />
                </div>
              </div>
            )}

            {/* Step 2: Farm Details */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10">
                    <Leaf className="h-5 w-5 text-success" />
                  </div>
                  <h3 className={cn('font-semibold', isEthiopicScript && 'font-ethiopic')}>
                    {t('profile.step.farm')}
                  </h3>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground mb-2 block">{t('profile.crop')}</Label>
                  <Select value={formData.cropType} onValueChange={(v) => updateField('cropType', v)}>
                    <SelectTrigger className="h-11 rounded-xl">
                      <SelectValue placeholder="Select crop" />
                    </SelectTrigger>
                    <SelectContent>
                      {crops.map((c) => (
                        <SelectItem key={c} value={c}>
                          {t(`crop.${c}` as TranslationKey)}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground mb-2 block">{t('profile.stage')}</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {stages.map((stage) => (
                      <button
                        key={stage}
                        onClick={() => updateField('growthStage', stage)}
                        className={cn(
                          'p-3 rounded-xl border text-sm font-medium transition-all active:scale-95',
                          formData.growthStage === stage
                            ? 'bg-primary text-white border-primary shadow-md'
                            : 'bg-card hover:bg-muted border-border'
                        )}
                      >
                        {t(`stage.${stage}` as TranslationKey)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground mb-2 block">{t('profile.irrigation')}</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {['rainfed', 'irrigated'].map((type) => (
                      <button
                        key={type}
                        onClick={() => updateField('irrigation', type)}
                        className={cn(
                          'p-3 rounded-xl border text-sm font-medium transition-all active:scale-95',
                          formData.irrigation === type
                            ? 'bg-primary text-white border-primary shadow-md'
                            : 'bg-card hover:bg-muted border-border'
                        )}
                      >
                        {t(`irrigation.${type}` as TranslationKey)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Climate Context */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="flex items-center gap-3 mb-2">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-info/10">
                    <Cloud className="h-5 w-5 text-info" />
                  </div>
                  <h3 className={cn('font-semibold', isEthiopicScript && 'font-ethiopic')}>
                    {t('profile.step.climate')}
                  </h3>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground mb-2 block">{t('profile.rainfall')}</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {['low', 'normal', 'heavy'].map((level) => (
                      <button
                        key={level}
                        onClick={() => updateField('rainfall', level)}
                        className={cn(
                          'p-3 rounded-xl border text-sm font-medium transition-all active:scale-95',
                          formData.rainfall === level
                            ? 'bg-primary text-white border-primary shadow-md'
                            : 'bg-card hover:bg-muted border-border'
                        )}
                      >
                        {t(`rainfall.${level}` as TranslationKey)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground mb-2 block">{t('profile.temperature')}</Label>
                  <div className="grid grid-cols-3 gap-2">
                    {['cool', 'normal', 'hot'].map((level) => (
                      <button
                        key={level}
                        onClick={() => updateField('temperature', level)}
                        className={cn(
                          'p-3 rounded-xl border text-sm font-medium transition-all active:scale-95',
                          formData.temperature === level
                            ? 'bg-primary text-white border-primary shadow-md'
                            : 'bg-card hover:bg-muted border-border'
                        )}
                      >
                        {t(`temperature.${level}` as TranslationKey)}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label className="text-xs text-muted-foreground mb-2 block">{t('profile.season')}</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {['dry', 'rainy'].map((season) => (
                      <button
                        key={season}
                        onClick={() => updateField('season', season)}
                        className={cn(
                          'p-3 rounded-xl border text-sm font-medium transition-all active:scale-95',
                          formData.season === season
                            ? 'bg-primary text-white border-primary shadow-md'
                            : 'bg-card hover:bg-muted border-border'
                        )}
                      >
                        {t(`season.${season}` as TranslationKey)}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex gap-3">
          <Button
            variant="outline"
            onClick={() => setCurrentStep((s) => s - 1)}
            disabled={currentStep === 0}
            className="flex-1 h-12 rounded-xl gap-2"
          >
            <ChevronLeft className="h-4 w-4" />
            {t('profile.back')}
          </Button>

          {currentStep < steps.length - 1 ? (
            <Button onClick={() => setCurrentStep((s) => s + 1)} className="flex-1 h-12 rounded-xl gap-2">
              {t('profile.next')}
              <ChevronRight className="h-4 w-4" />
            </Button>
          ) : (
            <Button onClick={handleSave} disabled={loading} className="flex-1 h-12 rounded-xl gap-2">
              <Check className="h-4 w-4" />
              {t('profile.save')}
            </Button>
          )}
        </div>
      </div>
    </AppShell>
  );
}
