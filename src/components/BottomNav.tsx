import { Link, useLocation } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Home, Camera, History, Library } from "lucide-react";
import { cn } from "@/lib/utils";
import { TranslationKey } from "@/lib/i18n/translations";

const navItems = [
  { to: "/", icon: Home, labelKey: "nav.home" as const },
  { to: "/diagnose", icon: Camera, labelKey: "nav.scan" as const },
  { to: "/profile", icon: Library, labelKey: "nav.library" as const },
  { to: "/history", icon: History, labelKey: "nav.history" as const },
];

export function BottomNav() {
  const location = useLocation();
  const { t, isEthiopicScript } = useLanguage();

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-border/60 bg-card/95 backdrop-blur-md safe-area-pb sm:rounded-t-3xl sm:border-x sm:border-t sm:shadow-lg">
      <div className="app-shell-inner flex items-center justify-around px-2 py-2.5 sm:px-4">
        {navItems.map((item) => {
          const isActive =
            item.to === "/"
              ? location.pathname === "/"
              : location.pathname === item.to ||
                location.pathname.startsWith(item.to + "/");
          return (
            <Link
              key={item.to}
              to={item.to}
              className={cn(
                "flex min-w-[68px] flex-col items-center gap-1 rounded-2xl px-2 py-1.5 transition-colors",
                isActive ? "text-primary" : "text-muted-foreground active:scale-95",
              )}
            >
              <span
                className={cn(
                  "flex h-11 w-11 items-center justify-center rounded-2xl transition-all",
                  isActive
                    ? "bg-primary/12 text-primary"
                    : "bg-transparent text-muted-foreground",
                )}
              >
                <item.icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <span
                className={cn(
                  "text-[10px] font-semibold leading-none tracking-tight",
                  isEthiopicScript && "font-ethiopic",
                )}
              >
                {t(item.labelKey as TranslationKey)}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
