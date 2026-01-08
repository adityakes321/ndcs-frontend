import { useState } from "react";
import {
  LayoutDashboard,
  Users,
  FileText,
  Settings,
  BarChart3,
  MessageSquare,
  Shield,
  Home,
  HelpCircle,
  Bell,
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
    
        { name: "Group A", href: "/Master-Management/Major-And-Non-Major-Ports" }, 
        { name: "Group B", href: "/Master-Management/Non-Port-Organization" },
        { name: "Group C", href: "/Master-Management/Indian-States" },
      ],
    },
    // ------------------------------------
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
                            {item.children.map((child) => (
                              <li key={child.name}>
                                <NavLink
                                  to={child.href}
                                  // Increased left padding (pl-12) to align text with parent text
                                  className="flex items-center gap-3 rounded-md pl-12 pr-3 py-2 text-sm font-medium text-sidebar-foreground transition-colors hover:bg-[#244855] hover:text-white"
                                  activeClassName="bg-[#90AEAD] text-sidebar-accent-foreground"
                                >
                                
                                  {child.name}
                                </NavLink>
                              </li>
                            ))}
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