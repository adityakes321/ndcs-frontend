import { useState } from "react";
import { cn } from "@/lib/utils";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Plus } from "lucide-react";

interface Organization {
  id: number;
  name: string;
  isActive: boolean;
}

const initialOrganizations: Organization[] = [
  { id: 1, name: "Shipping Corporation of India (SCI)", isActive: true },
  { id: 2, name: "Dredging Corporation of India (DCI)", isActive: true },
  { id: 3, name: "Inland Waterways Authority of India (IWAI)", isActive: true },
  { id: 4, name: "Directorate General of Shipping", isActive: true },
  { id: 5, name: "Cochin Shipyard Limited", isActive: false },
  { id: 6, name: "Container Corporation of India (CONCOR)", isActive: true },
];

export default function NonPortOrganization() {
  const [organizations, setOrganizations] = useState<Organization[]>(initialOrganizations);

  const toggleStatus = (id: number) => {
    setOrganizations((prevOrgs) =>
      prevOrgs.map((org) =>
        org.id === id ? { ...org, isActive: !org.isActive } : org
      )
    );
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Non-Port Organization</h1>
        
        <Button className="bg-[#244855] hover:bg-[#1a3641]">
          <Plus className="mr-2 h-4 w-4" /> Add Organization
        </Button>
      </div>

      <div className="rounded-md border bg-card text-card-foreground shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[100px] text-center">S.No</TableHead>
              <TableHead className="text-center">Organization Name</TableHead>
              <TableHead className="text-center">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {organizations.map((org, index) => (
              <TableRow key={org.id}>
                <TableCell className="font-medium text-center">{index + 1}</TableCell>
                
                <TableCell className="text-center">{org.name}</TableCell>
                
                <TableCell>
                  <div className="flex items-center justify-center gap-2">
                    <span 
                      className={cn(
                        "text-xs font-medium w-16 text-right", 
                        org.isActive ? "text-green-600 dark:text-green-400" : "text-muted-foreground"
                      )}
                    >
                      {org.isActive ? "Enabled" : "Disabled"}
                    </span>
                    <Switch
                      checked={org.isActive}
                      onCheckedChange={() => toggleStatus(org.id)}
                      className="data-[state=checked]:bg-green-600"
                    />
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}