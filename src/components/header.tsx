import { CompassIcon } from "./icons";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import Link from 'next/link';
import { Button } from "./ui/button";
import { useTranslations } from "next-intl";

export function Header() {
  const t = useTranslations("Header");
  return (
    <header className="border-b bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center transition-transform group-hover:scale-110">
              <CompassIcon className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              {t('title')}
            </span>
          </Link>
          <div className="flex items-center gap-2">
             <nav className="hidden md:flex gap-1">
                <Button variant="ghost" asChild>
                    <Link href="/">{t('home')}</Link>
                </Button>
                <Button variant="ghost" asChild>
                    <Link href="/internships">{t('internships')}</Link>
                </Button>
                <Button variant="ghost" asChild>
                    <Link href="/roadmaps">{t('roadmaps')}</Link>
                </Button>
            </nav>
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
