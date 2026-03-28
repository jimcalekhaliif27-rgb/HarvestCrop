import { Link, useLocation, useNavigate } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { Home, Camera, History, Library, LayoutDashboard, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { TranslationKey } from "@/lib/i18n/translations";
import { LanguageSelector } from "@/components/LanguageSelector";
import { InstallButton } from "@/components/InstallButton";

const navItems = [
  { to: "/", icon: Home, labelKey: "nav.home" as const },
  { to: "/diagnose", icon: Camera, labelKey: "nav.scan" as const },
  { to: "/profile", icon: Library, labelKey: "nav.library" as const },
  { to: "/history", icon: History, labelKey: "nav.history" as const },
];

export function DesktopSidebar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { t, isEthiopicScript } = useLanguage();

  return (
    <aside
      className="fixed inset-y-0 left-0 z-50 hidden w-64 flex-col border-r border-border/60 bg-card/95 backdrop-blur-md safe-area-pt lg:flex"
      aria-label="Main navigation"
    >
      <div className="flex h-16 shrink-0 items-center border-b border-border/50 px-6">
        <Link
          to="/"
          className={cn(
            "text-xl font-bold tracking-tight text-primary transition-opacity hover:opacity-90",
            isEthiopicScript && "font-ethiopic",
          )}
        >
          {t("app.name")}
        </Link>
      </div>

      <nav className="flex flex-1 flex-col gap-1 overflow-y-auto p-3">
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
                "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-semibold transition-colors",
                isActive
                  ? "bg-primary/12 text-primary"
                  : "text-muted-foreground hover:bg-muted/80 hover:text-foreground",
              )}
            >
              <span
                className={cn(
                  "flex h-10 w-10 items-center justify-center rounded-xl",
                  isActive ? "bg-primary/15 text-primary" : "bg-muted/50",
                )}
              >
                <item.icon className="h-5 w-5" strokeWidth={2} />
              </span>
              <span className={cn(isEthiopicScript && "font-ethiopic")}>
                {t(item.labelKey as TranslationKey)}
              </span>
            </Link>
          );
        })}
      </nav>

      <div className="flex shrink-0 flex-col gap-1 border-t border-border/60 p-3">
        <Link
          to="/dashboard"
          className={cn(
            "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground",
            isEthiopicScript && "font-ethiopic",
          )}
        >
          <LayoutDashboard className="h-5 w-5 shrink-0 text-primary" />
          {t("nav.dashboard")}
        </Link>
        <Link
          to="/settings"
          className={cn(
            "flex items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-muted/80 hover:text-foreground",
            isEthiopicScript && "font-ethiopic",
          )}
        >
          <Settings className="h-5 w-5 shrink-0 text-primary" />
          {t("nav.settings")}
        </Link>
        <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-muted/40 px-3 py-2">
          <span
            className={cn(
              "text-xs text-muted-foreground",
              isEthiopicScript && "font-ethiopic",
            )}
          >
            {t("settings.language")}
          </span>
          <LanguageSelector compact />
        </div>
        <div className="rounded-2xl border border-border/60 bg-muted/30 p-2">
          <InstallButton variant="compact" className="w-full justify-center" />
        </div>
        <button
          type="button"
          onClick={() => {
            logout();
            navigate("/login", { replace: true });
          }}
          className={cn(
            "flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-destructive/10 hover:text-destructive",
            isEthiopicScript && "font-ethiopic",
          )}
        >
          <LogOut className="h-5 w-5 shrink-0" />
          {t("auth.logout")}
        </button>
      </div>
    </aside>
  );
}
