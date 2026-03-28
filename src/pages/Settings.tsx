import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLanguage } from '@/contexts/LanguageContext';
import { AppShell } from '@/components/AppShell';
import { getFarmerProfile, saveFarmerProfile, db } from '@/lib/db';
import { languages, Language, translations, TranslationKey } from '@/lib/i18n/translations';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { toast } from 'sonner';
import { Globe, User, MapPin, Leaf, Save, RotateCcw, AlertTriangle } from 'lucide-react';
import { cn } from '@/lib/utils';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';

const settingsTranslations = {
  'settings.title': { en: 'Settings', am: 'ቅንብሮች', om: 'Sajoo' },
  'settings.language': { en: 'Language', am: 'ቋንቋ', om: 'Afaan' },
  'settings.profile': { en: 'Profile', am: 'መገለጫ', om: 'Eenyummaa' },
  'settings.farm': { en: 'Farm Details', am: 'የእርሻ ዝርዝሮች', om: 'Ibsa Qonnaa' },
  'settings.save': { en: 'Save Changes', am: 'ለውጦችን ያስቀምጡ', om: 'Kuusi' },
  'settings.reset': { en: 'Reset Data', am: 'ዳታ ዳግም አስጀምር', om: 'Irra Deebi\'i' },
  'settings.resetWarning': { en: 'This will delete all your data. This cannot be undone.', am: 'ይህ ሁሉንም ዳታ ይሰርዛል።', om: 'Kun daataa hunda haqaata.' },
  'settings.saved': { en: 'Settings saved', am: 'ቅንብሮች ተቀምጠዋል', om: 'Kuufame' },
} as const;

export default function Settings() {
  const { t, language, setLanguage, isEthiopicScript } = useLanguage();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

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

  const ts = (key: keyof typeof settingsTranslations) => {
    return settingsTranslations[key][language] || settingsTranslations[key]['en'];
  };

  useEffect(() => {
    getFarmerProfile().then((data) => {
      if (data) {
        setFormData({
          name: data.name || '',
          phone: data.phone || '',
          region: data.region || '',
          zone: data.zone || '',
          village: data.village || '',
          cropType: data.cropType || '',
          growthStage: data.growthStage || '',
          farmSize: data.farmSize || '',
          irrigation: data.irrigation || '',
          rainfall: data.rainfall || '',
          temperature: data.temperature || '',
          season: data.season || '',
        });
      }
      setLoading(false);
    });
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      await saveFarmerProfile(formData);
      toast.success(ts('settings.saved'));
    } catch {
      toast.error(t('common.error'));
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    try {
      await db.farmerProfiles.clear();
      await db.diagnoses.clear();
      toast.success('Data reset');
      navigate('/');
    } catch {
      toast.error(t('common.error'));
    }
  };

  const updateField = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const regions = ['oromia', 'amhara', 'snnpr', 'tigray', 'sidama'];
  const crops = ['maize', 'wheat', 'teff', 'tomato', 'potato', 'sorghum', 'coffee'];
  const farmSizes = ['small', 'medium', 'large'];

  if (loading) {
    return (
      <AppShell title={ts('settings.title')}>
        <div className="py-20 text-center">
          <div className="h-10 w-10 mx-auto border-2 border-primary border-t-transparent rounded-full animate-spin" />
        </div>
      </AppShell>
    );
  }

  return (
    <AppShell title={ts('settings.title')}>
      <div className="app-container space-y-4 py-6 md:py-8">
        {/* Language */}
        <Card className="rounded-[1.5rem] border border-border/60 bg-card card-shadow">
          <CardContent className="p-4">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10">
                <Globe className="h-5 w-5 text-primary" />
              </div>
              <h3 className={cn('font-semibold', isEthiopicScript && 'font-ethiopic')}>
                {ts('settings.language')}
              </h3>
            </div>
            <Select value={language} onValueChange={(v) => setLanguage(v as Language)}>
              <SelectTrigger className="h-12 rounded-xl">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {languages.map((lang) => (
                  <SelectItem key={lang.code} value={lang.code} className="py-3">
                    <span className="flex items-center gap-2">
                      <span className="text-lg">{lang.flag}</span>
                      <span>{lang.nativeName}</span>
                    </span>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </CardContent>
        </Card>

        {/* Profile */}
        <Card className="rounded-[1.5rem] border border-border/60 bg-card card-shadow">
          <CardContent className="p-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-secondary/10">
                <User className="h-5 w-5 text-secondary" />
              </div>
              <h3 className={cn('font-semibold', isEthiopicScript && 'font-ethiopic')}>
                {ts('settings.profile')}
              </h3>
            </div>

            <div className="space-y-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">
                  {t('profile.name')}
                </Label>
                <Input
                  value={formData.name}
                  onChange={(e) => updateField('name', e.target.value)}
                  className="h-11 rounded-xl"
                  placeholder={t('profile.name')}
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">
                  {t('profile.phone')}
                </Label>
                <Input
                  value={formData.phone}
                  onChange={(e) => updateField('phone', e.target.value)}
                  className="h-11 rounded-xl"
                  placeholder={t('profile.phone')}
                />
              </div>
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  {t('profile.region')}
                </Label>
                <Select value={formData.region} onValueChange={(v) => updateField('region', v)}>
                  <SelectTrigger className="h-11 rounded-xl">
                    <SelectValue placeholder={t('profile.region')} />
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
            </div>
          </CardContent>
        </Card>

        {/* Farm */}
        <Card className="rounded-[1.5rem] border border-border/60 bg-card card-shadow">
          <CardContent className="p-4 space-y-4">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-success/10">
                <Leaf className="h-5 w-5 text-success" />
              </div>
              <h3 className={cn('font-semibold', isEthiopicScript && 'font-ethiopic')}>
                {ts('settings.farm')}
              </h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <Label className="text-xs text-muted-foreground mb-1.5 block">
                  {t('profile.crop')}
                </Label>
                <Select value={formData.cropType} onValueChange={(v) => updateField('cropType', v)}>
                  <SelectTrigger className="h-11 rounded-xl">
                    <SelectValue placeholder={t('profile.crop')} />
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
                <Label className="text-xs text-muted-foreground mb-1.5 block">
                  {t('profile.farmSize')}
                </Label>
                <Select value={formData.farmSize} onValueChange={(v) => updateField('farmSize', v)}>
                  <SelectTrigger className="h-11 rounded-xl">
                    <SelectValue placeholder={t('profile.farmSize')} />
                  </SelectTrigger>
                  <SelectContent>
                    {farmSizes.map((s) => (
                      <SelectItem key={s} value={s}>
                        {t(`farmSize.${s}` as TranslationKey)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Save Button */}
        <Button
          onClick={handleSave}
          disabled={saving}
          className="w-full h-12 rounded-xl gap-2"
        >
          <Save className="h-4 w-4" />
          <span className={cn(isEthiopicScript && 'font-ethiopic')}>
            {ts('settings.save')}
          </span>
        </Button>

        {/* Reset */}
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <Button
              variant="ghost"
              className="w-full h-12 rounded-xl text-destructive hover:text-destructive hover:bg-destructive/10 gap-2"
            >
              <RotateCcw className="h-4 w-4" />
              <span className={cn(isEthiopicScript && 'font-ethiopic')}>
                {ts('settings.reset')}
              </span>
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent className="rounded-2xl mx-4">
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-destructive" />
                {ts('settings.reset')}
              </AlertDialogTitle>
              <AlertDialogDescription className={cn(isEthiopicScript && 'font-ethiopic')}>
                {ts('settings.resetWarning')}
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
              <AlertDialogAction onClick={handleReset} className="rounded-xl bg-destructive text-destructive-foreground">
                Reset
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </AppShell>
  );
}
