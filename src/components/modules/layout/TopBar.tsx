"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Settings, LogOut, User, ChevronDown, Menu, X } from "lucide-react";
import { HeaderThemeToggle } from "./HeaderThemeToggle";
import { HeaderLangToggle } from "./HeaderLangToggle";
import { NavLinks } from "./NavLinks";
import { useI18n } from "@/components/providers/I18nProvider";

export function TopBar() {
  const { t } = useI18n();
  const pathname = usePathname();
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  // Close dropdown and mobile menu when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsDropdownOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Close mobile menu on pathname change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Prevent scroll when mobile menu is open
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isMobileMenuOpen]);

  // Get current page title from pathname
  const getPageTitle = () => {
    const parts = pathname.split("/").filter(Boolean);
    if (parts.length <= 1) return t("sidebar.overview");
    const lastPart = parts[parts.length - 1];
    return t(`sidebar.${lastPart}`) || lastPart.charAt(0).toUpperCase() + lastPart.slice(1);
  };

  return (
    <header className="h-16 border-b border-border-subtle bg-background/50 backdrop-blur-xl sticky top-0 z-40 px-4 md:px-8 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {/* Mobile Menu Toggle */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 rounded-lg hover:bg-surface text-text-muted transition-colors"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>

        <h1 className="text-lg font-semibold text-foreground hidden md:block">
          {getPageTitle()}
        </h1>
        <Link href="/" className="md:hidden font-bold text-lg text-primary">MulaiDulu</Link>
      </div>

      <div className="flex items-center gap-2 md:gap-4">
        <div className="flex items-center border-r border-border-subtle pr-2 md:pr-4 mr-2 md:mr-4 gap-1 md:gap-2">
          <HeaderLangToggle />
          <HeaderThemeToggle />
        </div>

        <div className="relative" ref={dropdownRef}>
          <button
            onClick={() => setIsDropdownOpen(!isDropdownOpen)}
            className="flex items-center gap-2 p-1.5 md:pl-1.5 md:pr-3 rounded-full md:rounded-xl hover:bg-surface transition-all border border-transparent hover:border-border-subtle group"
          >
            <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center text-primary border border-primary/20 group-hover:border-primary/40 transition-colors">
              <User size={18} />
            </div>
            <div className="hidden md:flex flex-col items-start leading-tight">
              <span className="text-xs font-semibold text-foreground">User Account</span>
              <span className="text-[10px] text-text-muted">Premium</span>
            </div>
            <ChevronDown size={14} className={`text-text-muted transition-transform duration-300 ${isDropdownOpen ? "rotate-180" : ""}`} />
          </button>

          {isDropdownOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-card border border-border-subtle rounded-2xl shadow-2xl overflow-hidden animate-in fade-in zoom-in-95 duration-200 origin-top-right">
              <div className="p-2">
                <Link
                  href="/dashboard/settings"
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-text-muted hover:text-foreground hover:bg-surface rounded-xl transition-all"
                >
                  <Settings size={18} />
                  <span>{t("sidebar.settings")}</span>
                </Link>
                <div className="h-px bg-border-subtle my-1 mx-2" />
                <Link
                  href="/"
                  onClick={() => setIsDropdownOpen(false)}
                  className="flex items-center gap-3 px-3 py-2.5 text-sm font-medium text-error hover:bg-error/10 rounded-xl transition-all"
                >
                  <LogOut size={18} />
                  <span>{t("sidebar.logout")}</span>
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Sidebar Overlay */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-[100] md:hidden">
          {/* Backdrop */}
          <div 
            className="absolute inset-0 bg-background/90 backdrop-blur-md animate-in fade-in duration-300" 
            onClick={() => setIsMobileMenuOpen(false)}
          />
          
          {/* Drawer Content */}
          <div 
            ref={mobileMenuRef}
            className="absolute left-0 top-0 bottom-0 w-72 bg-background border-r border-border-subtle p-6 shadow-[20px_0_50px_rgba(0,0,0,0.5)] animate-in slide-in-from-left duration-300 flex flex-col"
          >
            <div className="flex items-center justify-between mb-10">
              <Link href="/" className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center shrink-0 shadow-lg shadow-primary/20">
                  <span className="font-bold text-foreground text-xl">M</span>
                </div>
                <span className="font-bold text-xl tracking-tight">MulaiDulu</span>
              </Link>
              <button 
                onClick={() => setIsMobileMenuOpen(false)}
                className="p-2.5 rounded-xl hover:bg-surface text-text-muted transition-colors border border-border-subtle"
              >
                <X size={20} />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto hide-scrollbar">
              <NavLinks onItemClick={() => setIsMobileMenuOpen(false)} />
            </div>

            <div className="mt-auto pt-6 border-t border-border-subtle flex flex-col gap-2">
              <div className="flex items-center justify-between px-2 mb-2">
                <span className="text-xs font-medium text-text-muted">Mode & Bahasa</span>
              </div>
              <div className="flex gap-2">
                <div className="flex-1">
                  <HeaderLangToggle />
                </div>
                <div className="flex-1">
                  <HeaderThemeToggle />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
