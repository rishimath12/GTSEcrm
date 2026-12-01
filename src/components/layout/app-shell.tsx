"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  BarChart3,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  ChevronRight,
  CircleHelp,
  ClipboardList,
  Compass,
  Gauge,
  GitBranch,
  Handshake,
  LayoutDashboard,
  Settings2,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { LogoHomeLink } from "./logo-home-link";

const groups = [
  {
    label: "WORKSPACE",
    links: [{ href: "/dashboard", label: "Overview", icon: LayoutDashboard }],
  },
  {
    label: "SALES",
    links: [
      { href: "/sales", label: "Sales dashboard", icon: Gauge },
      { href: "/accounts", label: "Sales client list", icon: Building2 },
      { href: "/pipeline", label: "Opportunity pipeline", icon: GitBranch },
      { href: "/activities", label: "Outreach & meetings", icon: Handshake },
    ],
  },
  {
    label: "RESERVATIONS",
    links: [
      { href: "/reservations", label: "Operations dashboard", icon: Compass },
      { href: "/bookings", label: "Reservations log", icon: ClipboardList },
      {
        href: "/suppliers",
        label: "Suppliers & partners",
        icon: BriefcaseBusiness,
      },
      { href: "/events", label: "Sports events", icon: CalendarDays },
    ],
  },
  {
    label: "MANAGEMENT",
    links: [
      { href: "/reports", label: "Reports & financials", icon: BarChart3 },
      { href: "/settings", label: "Team & settings", icon: Settings2 },
    ],
  },
];

export function AppShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  return (
    <div className="app-shell">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <aside className="sidebar">
        <LogoHomeLink />
        <div className="workspace-label">
          <span className="workspace-icon">
            <Users size={17} />
          </span>
          <div>
            Team workspace<small>Sales & experiences</small>
          </div>
          <ChevronRight size={14} />
        </div>
        <nav aria-label="Main navigation">
          {groups.map((group) => (
            <div className="nav-group" key={group.label}>
              <p>{group.label}</p>
              {group.links.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "nav-link",
                    (pathname === href || pathname.startsWith(`${href}/`)) &&
                      "active",
                  )}
                  aria-current={
                    pathname === href || pathname.startsWith(`${href}/`)
                      ? "page"
                      : undefined
                  }
                >
                  <Icon size={17} />
                  <span>{label}</span>
                  {(pathname === href || pathname.startsWith(`${href}/`)) && (
                    <span className="nav-active-dot" />
                  )}
                </Link>
              ))}
            </div>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <Link href="/settings" className="help-link">
            <CircleHelp size={17} /> Getting started <ArrowUpRight size={14} />
          </Link>
          <div className="profile">
            <span className="avatar">TN</span>
            <div>
              Texas NOVA<small>Team demo · all workspaces</small>
            </div>
          </div>
        </div>
      </aside>
      <div className="main-area">
        <header className="topbar">
          <div className="breadcrumb">
            GTSE CRM <ChevronRight size={13} />
            <span>Team workspace</span>
          </div>
          <div className="topbar-actions">
            <span className="demo-pill">
              <span /> Sample data
            </span>
            <Link href="/accounts">
              Browse accounts <ArrowUpRight size={14} />
            </Link>
          </div>
        </header>
        <main id="main-content" className="page-content">
          {children}
        </main>
        <footer className="app-footer">
          <span>GTSE CRM · Team starter</span>
          <span>Fictional data · changes are not saved</span>
        </footer>
      </div>
    </div>
  );
}
