"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { NavLinks } from "./NavLinks";
import { useI18n } from "@/components/providers/I18nProvider";

export function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { t } = useI18n();

  const toggleSidebar = () => setIsCollapsed(!isCollapsed);

  return (
    <aside 
      className={`border-r border-border-subtle bg-card/50 backdrop-blur-xl hidden md:flex flex-col transition-all duration-300 relative z-20 ${
        isCollapsed ? "w-20" : "w-64"
      }`}
    >
      <div className={`h-16 flex items-center border-b border-border-subtle transition-all ${isCollapsed ? "justify-center px-0" : "px-6 justify-between"}`}>
        <Link href="/" className="flex items-center gap-2 overflow-hidden">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center shrink-0">
            <span className="font-bold text-foreground text-lg">M</span>
          </div>
          {!isCollapsed && <span className="font-bold text-lg tracking-tight whitespace-nowrap animate-in fade-in duration-300">MulaiDulu</span>}
        </Link>
        
        {!isCollapsed && (
          <button 
            onClick={toggleSidebar}
            className="p-1.5 rounded-lg hover:bg-surface text-text-muted transition-colors cursor-pointer"
            title="Collapse Sidebar"
          >
            <ChevronLeft size={18} />
          </button>
        )}
      </div>

      {isCollapsed && (
        <button 
          onClick={toggleSidebar}
          className="mx-auto mt-4 p-2 rounded-lg bg-primary/10 text-primary hover:bg-primary/20 transition-colors cursor-pointer"
          title="Expand Sidebar"
        >
          <ChevronRight size={18} />
        </button>
      )}
      
      <div className="flex-1 py-6 px-4 flex flex-col gap-1 overflow-y-auto hide-scrollbar">
        <NavLinks isCollapsed={isCollapsed} />
      </div>
    </aside>
  );
}
