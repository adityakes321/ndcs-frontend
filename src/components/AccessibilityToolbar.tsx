import { Sun, Moon, Contrast, Type, Pause } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { useTheme } from "@/contexts/ThemeContext";

export function AccessibilityToolbar() {
  const { theme, setTheme, fontSize, setFontSize, reducedMotion, toggleReducedMotion } = useTheme();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" size="icon" aria-label="Accessibility options">
          <Contrast className="h-5 w-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-64">
        <DropdownMenuLabel>Accessibility Options</DropdownMenuLabel>
        <DropdownMenuSeparator />
        
        <div className="p-2">
          <p className="mb-2 text-xs font-medium text-muted-foreground">Theme</p>
          <div className="grid grid-cols-3 gap-2">
            <Button
              variant={theme === "light" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("light")}
              className="gap-2"
            >
              <Sun className="h-4 w-4" />
              Light
            </Button>
            <Button
              variant={theme === "dark" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("dark")}
              className="gap-2"
            >
              <Moon className="h-4 w-4" />
              Dark
            </Button>
            <Button
              variant={theme === "high-contrast" ? "default" : "outline"}
              size="sm"
              onClick={() => setTheme("high-contrast")}
              className="gap-2"
            >
              <Contrast className="h-4 w-4" />
              High
            </Button>
          </div>
        </div>

        <DropdownMenuSeparator />

        <div className="p-2">
          <p className="mb-2 text-xs font-medium text-muted-foreground">Font Size</p>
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

        <DropdownMenuItem onClick={toggleReducedMotion}>
          <Pause className="mr-2 h-4 w-4" />
          {reducedMotion ? "Enable" : "Disable"} Animations
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
