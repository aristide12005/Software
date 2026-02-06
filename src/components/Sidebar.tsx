"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  Megaphone,
  CreditCard,
  Users,
  Settings,
  Shield,
  Link as LinkIcon
} from "lucide-react";
import clsx from "clsx";
import { useLanguage } from "@/context/LanguageContext";

// Material Symbols Outlined
function SidebarToggleIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <span className="material-symbols-outlined" style={{ fontSize: '24px' }}>
      {isOpen ? "left_panel_close" : "left_panel_open"}
    </span>
  );
}

export function Sidebar() {
  const pathname = usePathname();
  const [isCollapsed, setIsCollapsed] = useState(false);
  const { dict } = useLanguage();

  const MENU_ITEMS = [
    { label: dict.sidebar.home, icon: LayoutGrid, href: "/" },
    { label: dict.sidebar.trainees, icon: Users, href: "/trainees" },
    { label: dict.sidebar.notes, icon: Megaphone, href: "/notes" },
    { label: dict.sidebar.attendance, icon: CreditCard, href: "/attendance" },
    { label: dict.sidebar.grades, icon: Shield, href: "/grades" },
    { label: dict.sidebar.documents, icon: LinkIcon, href: "/documents" },
  ];

  return (
    <aside
      className={clsx(
        "bg-sidebar flex-shrink-0 flex flex-col h-screen sticky top-0 border-r border-gray-100 overflow-y-auto transition-all duration-300 ease-in-out",
        isCollapsed ? "w-20" : "w-64"
      )}
    >
      {/* Toggle Button - Placed at the top right of the sidebar or inline with profile */}
      <div className={clsx("flex items-center", isCollapsed ? "justify-center pt-4" : "justify-end px-4 pt-4")}>
        <button
          onClick={() => setIsCollapsed(!isCollapsed)}
          className="text-gray-400 hover:text-gray-600 p-1 rounded-full hover:bg-gray-100 transition-colors flex items-center justify-center"
          title={isCollapsed ? "Expand Sidebar" : "Collapse Sidebar"}
        >
          <SidebarToggleIcon isOpen={!isCollapsed} />
        </button>
      </div>

      {/* User Profile */}
      <div className={clsx("px-6 pb-6 flex items-center gap-3", isCollapsed ? "justify-center pt-2" : "pt-2")}>
        <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden flex-shrink-0">
          {/* Placeholder for avatar */}
          <img src="/user-avatar.png" alt="User" className="w-full h-full object-cover" />
        </div>
        {!isCollapsed && (
          <div className="flex-1 min-w-0 transition-opacity duration-300 opacity-100">
            <p className="text-sm font-semibold text-text-primary truncate">Justinus Lhaksana</p>
            <p className="text-xs text-text-secondary truncate">justinusl@mail.com</p>
          </div>
        )}
      </div>

      {/* Menu */}
      <nav className="flex-1 px-4 space-y-1 mt-4 flex flex-col">
        {MENU_ITEMS.map((item) => {
          const isActive = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
          return (
            <Link
              key={item.label}
              href={item.href}
              className={clsx(
                "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-colors",
                isActive
                  ? "bg-gray-100/80 text-text-primary"
                  : "text-text-secondary hover:bg-gray-50 hover:text-text-primary",
                isCollapsed ? "justify-center px-2" : ""
              )}
              title={isCollapsed ? item.label : undefined}
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!isCollapsed && <span className="truncate">{item.label}</span>}
            </Link>
          );
        })}

        {/* Separator and Settings at the bottom */}
        <div className="mt-auto pt-4 pb-6">
          <div className="h-px bg-gray-100 mx-4 mb-4"></div>
          <Link
            href="/settings"
            className={clsx(
              "flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium text-text-secondary hover:bg-gray-50 hover:text-text-primary transition-colors",
              isCollapsed ? "justify-center px-2" : ""
            )}
            title={isCollapsed ? dict.common.settings : undefined}
          >
            <Settings className="w-5 h-5 flex-shrink-0" />
            {!isCollapsed && <span>{dict.common.settings}</span>}
          </Link>
        </div>
      </nav>
    </aside>
  );
}
