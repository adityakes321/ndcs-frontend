import { ChevronRight, Home } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

const navigation = [
  { name: "Dashboard", href: "/dashboard" },
  {
    name: "Master Management",
    children: [
      {
        name: "Group A",
        children: [
          { name: "Organizations", href: "/Master-Management/Organizations" },
        ],
      },
      { name: "Group B", href: "/Master-Management/Non-Port-Organization" },
      { name: "Group C", href: "/Master-Management/Indian-States" },
    ],
  },
  {
    name: "License Management",
    children: [
      { name: "Vessel Operating License", href: "/License-Management/GroupA" },
      { name: "Coastal Trade License", href: "/License-Management/GroupB" },
      { name: "Passenger Vessel License", href: "/License-Management/GroupC" },
      { name: "Route License", href: "/License-Management/GroupD" },
      { name: "Special Cargo License", href: "/License-Management/GroupE" },
    ],
  },
  { name: "Role Management", href: "/Role-Management" },
  { name: "Settings", href: "/settings" },
];


function findBreadcrumbs(menu: any[], pathname: string, trail: any[] = []) {
  for (const item of menu) {
    const newTrail = [...trail, item];

 
    if (item.href && item.href.toLowerCase() === pathname.toLowerCase()) {
      return newTrail;
    }

    if (item.children) {
      const found = findBreadcrumbs(item.children, pathname, newTrail);
      if (found) return found;
    }
  }

  return null;
}

export function Breadcrumb() {
  const location = useLocation();
  const pathname = location.pathname;

  const matchedTrail = findBreadcrumbs(navigation, pathname);

  if (!matchedTrail) return null;

  return (
    <nav
      aria-label="Breadcrumb"
      className="flex flex-wrap items-center gap-1 text-sm text-muted-foreground"
    >
      <Link
        to="/"
        className="flex items-center gap-1 hover:text-foreground"
        aria-label="Home"
      >
        <Home className="h-4 w-4" />
        <span className="hidden sm:inline">Home</span>
      </Link>

      {matchedTrail.map((crumb, index) => {
        const isLast = index === matchedTrail.length - 1;

        return (
          <div key={crumb.name} className="flex items-center">
            <ChevronRight className="h-4 w-4 mx-1" />

            {isLast ? (
              <span className="font-medium text-foreground">{crumb.name}</span>
            ) : (
              <span className="hover:text-foreground">{crumb.name}</span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
