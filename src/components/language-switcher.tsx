"use client";

import { Languages } from "lucide-react";
import { useLocale } from "next-intl";
import { usePathname, useRouter } from "next/navigation";
import { useTransition } from "react";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

export function LanguageSwitcher() {
  const [isPending, startTransition] = useTransition();
  const router = useRouter();
  const pathname = usePathname();
  const locale = useLocale();

  function onSelectChange(nextLocale: string) {
    startTransition(() => {
      // The `pathname` returned by `usePathname` might be missing the locale
      // if it's the default one. We need to handle this case.
      const currentPath = window.location.pathname;
      const pathParts = currentPath.split('/');
      
      // Check if the second part of the path is a locale
      const locales = ["en", "hi", "ta"];
      let newPath;

      if (locales.includes(pathParts[1])) {
        // If the current path includes a locale, replace it
        pathParts[1] = nextLocale;
        newPath = pathParts.join('/');
      } else {
        // If the current path does not include a locale (default), add it
        newPath = `/${nextLocale}${currentPath}`;
      }
      
      // Ensure there are no double slashes, except for the protocol part.
      newPath = newPath.replace(/\/{2,}/g, '/');

      router.replace(newPath, { scroll: false });
    });
  }

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" size="icon" disabled={isPending}>
          <Languages className="h-[1.2rem] w-[1.2rem]" />
          <span className="sr-only">Change language</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end">
        <DropdownMenuItem onClick={() => onSelectChange("en")}>
          English
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onSelectChange("hi")}>
          Hindi
        </DropdownMenuItem>
        <DropdownMenuItem onClick={() => onSelectChange("ta")}>
          Tamil
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
