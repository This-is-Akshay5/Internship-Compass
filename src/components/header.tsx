import { CompassIcon } from "./icons";
import { ThemeToggle } from "./theme-toggle";
import { LanguageSwitcher } from "./language-switcher";
import Link from 'next/link';
import { Button } from "./ui/button";
import { useTranslations } from "next-intl";
import { Sheet, SheetContent, SheetTrigger } from "./ui/sheet";
import { Menu } from "lucide-react";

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
            <div className="md:hidden">
              <Sheet>
                <SheetTrigger asChild>
                  <Button variant="outline" size="icon">
                    <Menu className="h-5 w-5" />
                    <span className="sr-only">Open Menu</span>
                  </Button>
                </SheetTrigger>
                <SheetContent side="right">
                  <div className="grid gap-4 py-4">
                    <Link href="/" className="flex items-center gap-3 group">
                        <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center transition-transform group-hover:scale-110">
                        <CompassIcon className="h-5 w-5 text-primary-foreground" />
                        </div>
                        <span className="text-lg font-bold tracking-tight">
                        {t('title')}
                        </span>
                    </Link>
                    <nav className="grid gap-2">
                        <Button variant="ghost" asChild className="justify-start">
                            <Link href="/">{t('home')}</Link>
                        </Button>
                        <Button variant="ghost" asChild className="justify-start">
                            <Link href="/internships">{t('internships')}</Link>
                        </Button>
                        <Button variant="ghost" asChild className="justify-start">
                            <Link href="/roadmaps">{t('roadmaps')}</Link>
                        </Button>
                    </nav>
                  </div>
                </SheetContent>
              </Sheet>
            </div>
            <LanguageSwitcher />
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
