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

interface SidebarProps {
  isOpen: boolean;
  className?: string;
}

export function Sidebar({ isOpen, className }: SidebarProps) {
  const { user } = useAuth();
  const [expandedMenus, setExpandedMenus] = useState<string[]>([]);

  const toggleMenu = (name: string) => {
    setExpandedMenus((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, roles: ["*"] },
    {
      name: "User Management",
      href: "/users-Management",
      icon: Users,
      roles: ["admin", "moderator"],
    },
    {
      name: "Master Management",
      icon: Database,
      roles: ["admin"],
      children: [
        {
          name: "Group A",
          children: [
            {
              name: "Organizations",
              href: "/Master-Management/Organizations",
            },
          ],
        },
        { name: "Group B", href: "/Master-Management/Non-Port-Organization" },
        { name: "Group C", href: "/Master-Management/Indian-States" },
      ],
    },
    {
      name: "License Management",
      icon: Database,
      roles: ["admin"],
      children: [
        { name: "Vessel Operating License", href: "/License-Management/GroupA" },
        { name: "Coastal Trade License", href: "/License-Management/GroupB" },
        { name: "Passenger Vessel License", href: "/License-Management/GroupC" },
        { name: "Route License", href: "/License-Management/GroupD" },
        { name: "Special Cargo License", href: "/License-Management/GroupE" },
      ],
    },
    {
      name: "Voyage & Route",
      href: "/Voyage-Route",
      icon: FileText,
      roles: ["admin", "content_manager", "moderator"],
    },
    {
      name: "Vessel Registry",
      href: "/Vessel-Registry",
      icon: FileText,
      roles: ["admin", "content_manager", "moderator"],
    },
    {
      name: "Crew & Manning",
      href: "/Crew-Manning",
      icon: FileText,
      roles: ["admin", "content_manager", "moderator"],
    },
    {
      name: "Compliance & Inspection Module",
      href: "/Compliance-Inspection",
      icon: FileText,
      roles: ["admin", "content_manager", "moderator"],
    },
    {
      name: "Analytics & Reporting",
      href: "/Analytics-Reporting",
      icon: FileText,
      roles: ["admin", "content_manager", "moderator"],
    },
    
    {
      name: "Role Management",
      href: "/Role-Management",
      icon: FileText,
      roles: ["admin", "content_manager", "moderator"],
    },
    {
      name: "Settings",
      href: "/settings",
      icon: Settings,
      roles: ["*"],
    },
  ];

  const helpLinks = [
    { name: "Help & FAQ", href: "/help", icon: HelpCircle },
    { name: "Accessibility", href: "/accessibility", icon: Shield },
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
      aria-label="Main navigation"
    >
      <ScrollArea className="h-full py-6">
        <nav className="space-y-6 px-3">
          <div>
            <h2 className="mb-2 px-4 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
              Main Menu
            </h2>
            <ul className="space-y-1" role="list">
              {navigation
                .filter((item) => canAccess(item.roles))
                .map((item) => {
                  if (item.children) {
                    const isExpanded = expandedMenus.includes(item.name);
                    return (
                      <li key={item.name}>
                        <button
                          onClick={() => toggleMenu(item.name)}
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
                                const isChildExpanded = expandedMenus.includes(child.name);
                                return (
                                  <li key={child.name}>
                                    <button
                                      onClick={(e) => {
                                        e.stopPropagation(); 
                                        toggleMenu(child.name);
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
                                          <li key={grandChild.name}>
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
                                <li key={child.name}>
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
                    <li key={item.name}>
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
              Support
            </h2>
            <ul className="space-y-1" role="list">
              {helpLinks.map((item) => (
                <li key={item.name}>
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
            <h3 className="mb-2 text-sm font-semibold">Need Help?</h3>
            <p className="mb-3 text-xs text-muted-foreground">
              Contact our support team for assistance
            </p>
            <p className="text-xs font-medium">📞 1800-111-XXXX</p>
            <p className="text-xs font-medium">✉️ support@gov.in</p>
          </div>
        </nav>
      </ScrollArea>
    </aside>
  );
}