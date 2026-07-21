import { useLanguage } from '@/lib/language';
import { Button } from '@/components/ui/button';

export function LanguageToggle() {
  const { language, changeLanguage, t } = useLanguage();

  return (
    <div className="flex items-center bg-muted rounded-full p-1" data-testid="language-toggle">
      <Button
        variant={language === 'en' ? 'default' : 'ghost'}
        size="sm"
        className="rounded-full px-3 py-1 text-sm font-medium h-8"
        onClick={() => changeLanguage('en')}
        data-testid="button-language-en"
      >
        EN
      </Button>
      <Button
        variant={language === 'hi' ? 'default' : 'ghost'}
        size="sm"
        className="rounded-full px-3 py-1 text-sm font-medium h-8"
        onClick={() => changeLanguage('hi')}
        data-testid="button-language-hi"
      >
        हिं
      </Button>
    </div>
  );
}
