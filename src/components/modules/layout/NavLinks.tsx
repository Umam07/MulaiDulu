"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Compass, PieChart, BookOpen, Calculator, Wallet } from "lucide-react";
import { useI18n } from "@/components/providers/I18nProvider";

interface NavLinksProps {
  isCollapsed?: boolean;
  onItemClick?: () => void;
}

export function NavLinks({ isCollapsed, onItemClick }: NavLinksProps) {
  const pathname = usePathname();
  const { t } = useI18n();

  const links = [
    { href: "/dashboard", icon: <LayoutDashboard size={18} />, label: t("sidebar.overview") },
    { href: "/dashboard/radar", icon: <Compass size={18} />, label: t("sidebar.radar") },
    { href: "/dashboard/profil", icon: <PieChart size={18} />, label: t("sidebar.profil") },
    { href: "/dashboard/ensiklopedia", icon: <BookOpen size={18} />, label: t("sidebar.ensiklopedia") },
    { href: "/dashboard/simulator", icon: <Calculator size={18} />, label: t("sidebar.simulator") },
    { href: "/dashboard/manajemen", icon: <Wallet size={18} />, label: t("sidebar.manajemen") },
  ];

  return (
    <div className="flex flex-col gap-1">
      {!isCollapsed && (
        <div className="text-xs font-semibold text-text-muted uppercase tracking-wider mb-2 px-2 animate-in fade-in duration-300">
          {t("sidebar.mainMenu")}
        </div>
      )}
      {links.map((link) => {
        const isActive = link.href === "/dashboard" 
          ? pathname === "/dashboard" 
          : pathname.startsWith(link.href);

        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={onItemClick}
            title={isCollapsed ? link.label : ""}
            className={`flex items-center gap-3 py-2.5 text-sm font-medium rounded-xl transition-all ${
              isActive
                ? "bg-primary/10 text-primary shadow-[inset_2px_0_0_0_#1a56db]"
                : "text-text-muted hover:text-foreground hover:bg-surface"
            } ${isCollapsed ? "w-10 justify-center px-0" : "px-3 w-full"}`}
          >
            <div className={isActive ? "text-primary" : ""}>
              {link.icon}
            </div>
            {!isCollapsed && <span className="whitespace-nowrap">{link.label}</span>}
          </Link>
        );
      })}
    </div>
  );
}
