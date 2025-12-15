
"use client";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { SettingsModal } from "@/components/shared/settings-modal";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/firebase";
import { LogOut } from "lucide-react";

export function Header() {
  const auth = useAuth();
  return (
    <header className="sticky top-0 z-10 flex h-14 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm sm:h-16 sm:px-6">
      <div className="flex items-center gap-2 md:hidden">
        <SidebarTrigger />
      </div>
      <div className="flex-1">
        {/* Breadcrumbs or page title could go here */}
      </div>
      <div className="flex items-center gap-4">
        <ThemeToggle />
        <SettingsModal />
        <Button variant="ghost" size="icon" onClick={() => auth.signOut()}>
            <LogOut className="h-[1.2rem] w-[1.2rem]" />
            <span className="sr-only">Sign Out</span>
        </Button>
      </div>
    </header>
  );
}
