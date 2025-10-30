import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useTheme } from "./ThemeProvider";

export function Header() {
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 transition-colors">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          <div className="flex items-center">
            <h1 className="text-xl md:text-2xl font-bold text-foreground">
              Religion and Secularism in France
            </h1>
          </div>
          
          <Button
            size="icon"
            variant="ghost"
            onClick={toggleTheme}
            data-testid="button-theme-toggle"
            aria-label={`Switch to ${theme === "light" ? "dark" : "light"} mode`}
            className="transition-transform hover:scale-110 active:scale-95"
          >
            {theme === "light" ? (
              <Moon className="h-5 w-5 animate-spin-in" />
            ) : (
              <Sun className="h-5 w-5 animate-spin-in" />
            )}
          </Button>
        </div>
      </div>
    </header>
  );
}
