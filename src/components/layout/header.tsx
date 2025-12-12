"use client";
import { SidebarTrigger } from "@/components/ui/sidebar";
import { SettingsModal } from "@/components/shared/settings-modal";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function Header() {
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
      </div>
    </header>
  );
}
