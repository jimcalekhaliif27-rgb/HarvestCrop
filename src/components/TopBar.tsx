import { useNavigate, useLocation, Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { useAuth } from "@/contexts/AuthContext";
import { ChevronLeft, Menu, LayoutDashboard, Settings, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { LanguageSelector } from "./LanguageSelector";
import { InstallButton } from "./InstallButton";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface TopBarProps {
  title?: string;
  showBack?: boolean;
  showLogo?: boolean;
  transparent?: boolean;
}

export function TopBar({
  title,
  showBack = false,
  showLogo = false,
  transparent = false,
}: TopBarProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { t, isEthiopicScript } = useLanguage();
  const { logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const shouldShowBack =
    showBack ||
    (location.pathname !== "/" &&
      location.pathname !== "/dashboard" &&
      location.pathname !== "/history" &&
      location.pathname !== "/profile" &&
      location.pathname !== "/settings");

  const showCenterWordmark =
    showLogo || (!title && location.pathname === "/");

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-colors",
        transparent
          ? "bg-transparent"
          : "border-b border-border/50 bg-background/95 backdrop-blur-md",
      )}
    >
      <div className="app-shell-inner flex min-h-[3.5rem] items-center justify-between gap-3 px-4 safe-area-pt py-2 sm:px-6 lg:px-8 2xl:px-10">
        <div className="flex min-w-[44px] shrink-0 items-center justify-start lg:min-w-[48px]">
          {shouldShowBack ? (
            <button
              type="button"
              onClick={() => navigate(-1)}
              className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border/80 bg-card text-foreground shadow-sm transition-transform active:scale-95 lg:h-11 lg:w-11"
              aria-label="Go back"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
          ) : (
            <>
              <div className="lg:hidden">
                <Sheet open={menuOpen} onOpenChange={setMenuOpen}>
                  <SheetTrigger asChild>
                    <button
                      type="button"
                      className="flex h-10 w-10 items-center justify-center rounded-2xl border border-border/80 bg-card text-foreground shadow-sm transition-transform active:scale-95"
                      aria-label="Menu"
                    >
                      <Menu className="h-5 w-5" />
                    </button>
                  </SheetTrigger>
                  <SheetContent
                    side="left"
                    className="flex w-[min(100%,20rem)] flex-col gap-0 border-border/60 bg-card p-0"
                  >
                    <SheetHeader className="border-b border-border/60 px-6 py-5 text-left">
                      <SheetTitle
                        className={cn(
                          "text-lg font-bold text-primary",
                          isEthiopicScript && "font-ethiopic",
                        )}
                      >
                        {t("app.name")}
                      </SheetTitle>
                    </SheetHeader>
                    <nav className="flex flex-col gap-1 p-4">
                      <Button
                        variant="ghost"
                        className="h-12 justify-start gap-3 rounded-2xl font-medium"
                        asChild
                        onClick={() => setMenuOpen(false)}
                      >
                        <Link to="/dashboard">
                          <LayoutDashboard className="h-5 w-5 text-primary" />
                          {t("nav.dashboard")}
                        </Link>
                      </Button>
                      <Button
                        variant="ghost"
                        className="h-12 justify-start gap-3 rounded-2xl font-medium"
                        asChild
                        onClick={() => setMenuOpen(false)}
                      >
                        <Link to="/settings">
                          <Settings className="h-5 w-5 text-primary" />
                          {t("nav.settings")}
                        </Link>
                      </Button>
                      <div className="my-2 border-t border-border/60" />
                      <div className="flex items-center justify-between rounded-2xl border border-border/60 bg-muted/40 px-3 py-2">
                        <span
                          className={cn(
                            "text-sm text-muted-foreground",
                            isEthiopicScript && "font-ethiopic",
                          )}
                        >
                          {t("settings.language")}
                        </span>
                        <LanguageSelector compact />
                      </div>
                      <div className="rounded-2xl border border-border/60 bg-muted/30 p-3">
                        <InstallButton variant="compact" className="w-full justify-center" />
                      </div>
                      <Button
                        variant="ghost"
                        className="h-12 justify-start gap-3 rounded-2xl font-medium text-destructive hover:bg-destructive/10 hover:text-destructive"
                        onClick={() => {
                          setMenuOpen(false);
                          logout();
                          navigate("/login", { replace: true });
                        }}
                      >
                        <LogOut className="h-5 w-5" />
                        {t("auth.logout")}
                      </Button>
                    </nav>
                  </SheetContent>
                </Sheet>
              </div>
              <div className="hidden w-10 shrink-0 lg:block" aria-hidden />
            </>
          )}
        </div>

        <div className="min-w-0 flex-1 text-center lg:text-center">
          {title && !showCenterWordmark ? (
            <h1
              className={cn(
                "truncate text-[17px] font-bold tracking-tight text-foreground lg:text-lg",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              {title}
            </h1>
          ) : (
            <span
              className={cn(
                "text-lg font-bold tracking-tight text-primary lg:text-xl",
                showLogo && "lg:hidden",
                isEthiopicScript && "font-ethiopic",
              )}
            >
              {t("app.name")}
            </span>
          )}
        </div>

        <div className="flex min-w-[44px] shrink-0 justify-end lg:min-w-[48px]">
          <Link
            to="/profile"
            className="flex h-10 w-10 items-center justify-center overflow-hidden rounded-full border-2 border-background bg-muted shadow-sm ring-2 ring-border/50 transition-transform active:scale-95 lg:h-11 lg:w-11"
            aria-label={t("nav.profile")}
          >
            <span className="text-xl leading-none lg:text-2xl" aria-hidden>
              👨🏾‍🌾
            </span>
          </Link>
        </div>
      </div>
    </header>
  );
}
