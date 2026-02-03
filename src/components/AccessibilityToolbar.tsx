import { Sun, Moon, Contrast, Type, Pause, Globe } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Tooltip, TooltipTrigger, TooltipContent } from "@/components/ui/tooltip";
import { useTheme } from "@/contexts/ThemeContext"; 
import { useTranslation } from "react-i18next";

export function AccessibilityToolbar() {
  const { theme, setTheme, fontSize, setFontSize, reducedMotion, toggleReducedMotion } = useTheme();
  const { t, i18n } = useTranslation();

  const changeLanguage = (lng: string) => {
    i18n.changeLanguage(lng);
  };

  return (
    <DropdownMenu>
      <Tooltip>
        <TooltipTrigger asChild>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" aria-label={t('common.accessibility_options', 'Accessibility options')}>
              <Contrast className="h-5 w-5" />
            </Button>
          </DropdownMenuTrigger>
        </TooltipTrigger>
        <TooltipContent side="bottom">{t('common.accessibility_options', 'Accessibility options')}</TooltipContent>
      </Tooltip>
      <DropdownMenuContent align="end" className="w-72">
        <DropdownMenuLabel>{t('common.accessibility_options', 'Accessibility Options')}</DropdownMenuLabel>
        <DropdownMenuSeparator />

        <div className="p-2">
          <p className="mb-2 text-xs font-medium text-muted-foreground">
            {t("common.theme", "Theme")}
          </p>
          <div className="flex gap-2">
            <Button
              variant={theme === "light" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("light")}
              className="gap-2 flex-1 justify-center whitespace-nowrap"
            >
              <Sun className="h-4 w-4" />
              {t("common.light", "Light")}
            </Button>
            <Button
              variant={theme === "dark" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("dark")}
              className="gap-2 flex-1 justify-center whitespace-nowrap"
            >
              <Moon className="h-4 w-4" />
              {t("common.dark", "Dark")}
            </Button>
            <Button
              variant={theme === "high-contrast" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("high-contrast")}
              className="gap-2 flex-1 justify-center whitespace-nowrap text-xs"
              aria-label={t("common.high_contrast", "High contrast theme")}
            >
              <Contrast className="h-4 w-4" />
              {t("common.high", "High")}
            </Button>
          </div>
        </div>

        <DropdownMenuSeparator />

        <div className="p-2">
          <p className="mb-2 text-xs font-medium text-muted-foreground">{t('common.font_size', 'Font Size')}</p>
          <div className="grid grid-cols-3 gap-2">
            <Button
              variant={fontSize === "small" ? "default" : "outline"}
              size="sm"
              onClick={() => setFontSize("small")}
            >
              <Type className="h-3 w-3" />
            </Button>
            <Button
              variant={fontSize === "medium" ? "default" : "outline"}
              size="sm"
              onClick={() => setFontSize("medium")}
            >
              <Type className="h-4 w-4" />
            </Button>
            <Button
              variant={fontSize === "large" ? "default" : "outline"}
              size="sm"
              onClick={() => setFontSize("large")}
            >
              <Type className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <DropdownMenuSeparator />

        <div className="p-2">
          <p className="mb-2 text-xs font-medium text-muted-foreground">{t('common.language', 'Language')}</p>
          <div className="grid grid-cols-2 gap-2">
            <Button
              variant={i18n.language === "en" ? "default" : "outline"}
              size="sm"
              onClick={() => changeLanguage("en")}
              className="gap-2"
            >
              <Globe className="h-4 w-4" />
              English
            </Button>
            <Button
              variant={i18n.language === "hi" ? "default" : "outline"}
              size="sm"
              onClick={() => changeLanguage("hi")}
              className="gap-2"
            >
              <Globe className="h-4 w-4" />
              हिन्दी
            </Button>
          </div>
        </div>

        <DropdownMenuSeparator />

        <DropdownMenuItem onClick={toggleReducedMotion}>
          <Pause className="mr-2 h-4 w-4" />
          {reducedMotion ? t('common.enable_animations', 'Enable') : t('common.disable_animations', 'Disable')} {t('common.animations', 'Animations')}
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
