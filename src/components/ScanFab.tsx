import { Link, useLocation } from "react-router-dom";
import { Camera } from "lucide-react";
import { cn } from "@/lib/utils";

export function ScanFab() {
  const { pathname } = useLocation();
  if (pathname === "/diagnose") return null;

  return (
    <Link
      to="/diagnose"
      className={cn(
        "fixed z-40 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg card-shadow-lg",
        "bottom-[calc(5.5rem+env(safe-area-inset-bottom,0px))] right-5",
        "transition-transform active:scale-95 hover:opacity-95",
        "ring-4 ring-background/90",
      )}
      aria-label="Scan"
    >
      <Camera className="h-6 w-6" strokeWidth={2} />
    </Link>
  );
}
