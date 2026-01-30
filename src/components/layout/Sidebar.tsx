import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  HelpCircle,
  Shield,
  Database,
  ChevronDown,
  ChevronRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { NavLink } from "@/components/NavLink";
import { useAuth } from "@/contexts/AuthContext";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { useTranslation } from "react-i18next";

interface SidebarProps {
  isOpen: boolean;
  className?: string;
}

export function Sidebar({ isOpen, className }: SidebarProps) {
  const { user } = useAuth();
  const { t } = useTranslation();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const toggleMenu = (name: string) => {
    setExpandedMenus((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  const navigation = [
    { name: t('sidebar.dashboard', 'Dashboard'), href: "/dashboard", icon: LayoutDashboard, roles: ["*"], id: "dashboard" },
    {
      name: t('sidebar.user_management', 'User Management'),
      href: "/users-Management",
      icon: Users,
      roles: ["admin", "moderator",],
      id: "user_management"
    },
    {
      name: t('sidebar.master_management', 'Master Management'),
      icon: Database,
      roles: ["admin"],
      id: "master_management",
      children: [
        {
          name: t('sidebar.general_master_data', 'General Master Data'),
          id: "general_master_data",
          children: [
            {
              name: t('sidebar.organizations', 'Organizations'),
              href: "/Master-Management/Organizations",
              id: "organizations"
            },
          ],
        },
        { name: t('sidebar.group_b', 'Group B'), href: "/Master-Management/Non-Port-Organization", id: "group_b" },
        { name: t('sidebar.group_c', 'Group C'), href: "/Master-Management/Indian-States", id: "group_c" },
      ],
    },
    {
      name: t('sidebar.license_management', 'License Management'),
      icon: Database,
      roles: ["end_user"],
      id: "license_management",
      children: [
        { name: t('sidebar.vessel_operating_license', 'Vessel Operating License'), href: "/License-Management/GroupA", id: "vessel_operating_license" },
        { name: t('sidebar.coastal_trade_license', 'Coastal Trade License'), href: "/License-Management/GroupB", id: "coastal_trade_license" },
        { name: t('sidebar.passenger_vessel_license', 'Passenger Vessel License'), href: "/License-Management/GroupC", id: "passenger_vessel_license" },
        { name: t('sidebar.route_license', 'Route License'), href: "/License-Management/GroupD", id: "route_license" },
        { name: t('sidebar.special_cargo_license', 'Special Cargo License'), href: "/License-Management/GroupE", id: "special_cargo_license" },
      ],
    },
    {
      name: t('sidebar.voyage_route', 'Voyage & Route'),
      href: "/Voyage-Route",
      icon: FileText,
      roles: ["end_user"],
      id: "voyage_route"
    },
    {
      name: t('sidebar.vessel_registry', 'Vessel Registry'),
      href: "/Vessel-Registry",
      icon: FileText,
      roles: ["end_user"],
      id: "vessel_registry"
    },
    {
      name: t('sidebar.crew_manning', 'Crew & Manning'),
      href: "/Crew-Manning",
      icon: FileText,
      roles: ["end_user"],
      id: "crew_manning"
    },
    {
      name: t('sidebar.compliance_inspection', 'Compliance & Inspection Module'),
      href: "/Compliance-Inspection",
      icon: FileText,
      roles: ["end_user"],
      id: "compliance_inspection"
    },
    {
      name: t('sidebar.analytics_reporting', 'Analytics & Reporting'),
      href: "/Analytics-Reporting",
      icon: FileText,
      roles: ["end_user"],
      id: "analytics_reporting"
    },

    {
      name: t('sidebar.role_management', 'Role Management'),
      href: "/Role-Management",
      icon: FileText,
      roles: ["end_user"],
      id: "role_management"
    },
    {
      name: t('common.settings', 'Settings'),
      href: "/settings",
      icon: Settings,
      roles: ["*"],
      id: "settings"
    },
  ];

  const helpLinks = [
    { name: t('sidebar.help_faq', 'Help & FAQ'), href: "/help", icon: HelpCircle, id: "help" },
    { name: t('sidebar.accessibility', 'Accessibility'), href: "/accessibility", icon: Shield, id: "accessibility" },
  ];

  const canAccess = (roles: string[]) => {
    if (roles.includes("*")) return true;
    return user?.role && roles.includes(user.role);
  };

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-40 w-64 border-r bg-sidebar transition-transform duration-200 lg:relative lg:translate-x-0",
        isOpen ? "translate-x-0" : "-translate-x-full",
        className
      )}
      role="navigation"
      aria-label={t('sidebar.main_navigation', 'Main navigation')}
    >
      <ScrollArea className="h-full py-6">
        <nav className="space-y-6 px-3">
          <div>
            <h2 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('sidebar.main_menu', 'Main Menu')}
            </h2>
            <ul className="space-y-1" role="list">
              {navigation
                .filter((item) => canAccess(item.roles))
                .map((item) => {
                  if (item.children) {
                    const isExpanded = expandedMenus.includes(item.id);
                    return (
                      <li key={item.id}>
                        <button
                          onClick={() => toggleMenu(item.id)}
                          className={cn(
                            "flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors hover:bg-[#244855] hover:text-white",
                            isExpanded ? "text-sidebar-foreground" : "text-sidebar-foreground"
                          )}
                        >
                          <div className="flex items-center gap-3">
                            <item.icon className="h-5 w-5" aria-hidden="true" />
                            {item.name}
                          </div>
                          {isExpanded ? (
                            <ChevronDown className="h-4 w-4" />
                          ) : (
                            <ChevronRight className="h-4 w-4" />
                          )}
                        </button>

                        {isExpanded && (
                          <ul className="mt-1 space-y-1">
                            {item.children.map((child) => {

                              if (child.children) {
                                const isChildExpanded = expandedMenus.includes(child.id);
                                return (
                                  <li key={child.id}>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation();
                                        toggleMenu(child.id);
                                      }}
                                      className="flex w-full items-center justify-between gap-3 rounded-md pl-12 pr-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-[#244855] hover:text-white"
                                    >
                                      {child.name}
                                      {isChildExpanded ? (
                                        <ChevronDown className="h-3 w-3" />
                                      ) : (
                                        <ChevronRight className="h-3 w-3" />
                                      )}
                                    </button>

                                    {isChildExpanded && (
                                      <ul className="mt-1 space-y-1">
                                        {child.children.map((grandChild) => (
                                          <li key={grandChild.id}>
                                            <NavLink
                                              to={grandChild.href}
                                              className="flex items-center gap-3 rounded-md pl-16 pr-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-[#244855] hover:text-white"
                                              activeClassName="bg-[#90AEAD] text-sidebar-accent-foreground"
                                            >
                                              {grandChild.name}
                                            </NavLink>
                                          </li>
                                        ))}
                                      </ul>
                                    )}
                                  </li>
                                );
                              }

                              return (
                                <li key={child.id}>
                                  <NavLink
                                    to={child.href}
                                    className="flex items-center gap-3 rounded-md pl-12 pr-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-[#244855] hover:text-white"
                                    activeClassName="bg-[#90AEAD] text-sidebar-accent-foreground"
                                  >
                                    {child.name}
                                  </NavLink>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </li>
                    );
                  }

                  return (
                    <li key={item.id}>
                      <NavLink
                        to={item.href}
                        end={item.href === "/"}
                        className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-[#244855] hover:text-white"
                        activeClassName="bg-[#90AEAD] text-sidebar-accent-foreground"
                      >
                        <item.icon className="h-5 w-5" aria-hidden="true" />
                        {item.name}
                      </NavLink>
                    </li>
                  );
                })}
            </ul>
          </div>

          <Separator />


          <div>
            <h2 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              {t('sidebar.support', 'Support')}
            </h2>
            <ul className="space-y-1" role="list">
              {helpLinks.map((item) => (
                <li key={item.id}>
                  <NavLink
                    to={item.href}
                    className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                    activeClassName="bg-sidebar-accent text-sidebar-accent-foreground"
                  >
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                    {item.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          </div>

          <Separator />

          <div className="rounded-lg bg-muted p-4">
            <h3 className="mb-2 text-sm font-semibold">{t('sidebar.need_help', 'Need Help?')}</h3>
            <p className="mb-3 text-xs text-muted-foreground">
              {t('sidebar.contact_assist', 'Contact our support team for assistance')}
            </p>
            <p className="text-xs font-medium">📞 1800-111-XXXX</p>
            <p className="text-xs font-medium">✉️ support@gov.in</p>
          </div>
        </nav>
      </ScrollArea>
    </aside>
  );
}
