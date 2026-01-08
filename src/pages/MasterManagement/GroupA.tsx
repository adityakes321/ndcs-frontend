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
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button"; 
import { Switch } from "@/components/ui/switch";
import { Plus } from "lucide-react";

interface Port {
  id: number;
  name: string;
  category: "Major" | "Non-Major";
  isActive: boolean;
}

const initialPorts: Port[] = [
  { id: 1, name: "Chennai Port Authority", category: "Major", isActive: true },
  { id: 2, name: "Cochin Port Authority", category: "Major", isActive: true },
  { id: 3, name: "Mormugao Port Authority", category: "Major", isActive: false },
  { id: 4, name: "Mumbai Port Authority", category: "Major", isActive: true },
  { id: 5, name: "Kakinada Port", category: "Non-Major", isActive: true },
  { id: 6, name: "Mundra Port", category: "Non-Major", isActive: true },
  { id: 7, name: "Krishnapatnam Port", category: "Non-Major", isActive: false },
  { id: 8, name: "Gangavaram Port", category: "Non-Major", isActive: true },
];

export default function PortManagement() {
  const [ports, setPorts] = useState<Port[]>(initialPorts);

  const toggleStatus = (id: number) => {
    setPorts((prevPorts) =>
      prevPorts.map((port) =>
        port.id === id ? { ...port, isActive: !port.isActive } : port
      )
    );
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Port Management</h1>
        
        <Button className="bg-[#244855] hover:bg-[#1a3641]">
          <Plus className="mr-2 h-4 w-4" /> Add Port
        </Button>
      </div>

<div className="rounded-md border bg-card text-card-foreground shadow-sm">        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[100px]">S.No</TableHead>
              <TableHead>Port Name</TableHead>
              <TableHead>Category</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {ports.map((port, index) => (
              <TableRow key={port.id}>
                <TableCell className="font-medium">{index + 1}</TableCell>
                
                <TableCell>{port.name}</TableCell>
                
                <TableCell>
                 <Badge 
                    variant="outline" 
                    className={cn(
                      port.category === "Major" 
                        ? "border-blue-500 text-blue-700 bg-blue-50 dark:bg-blue-950/50 dark:text-blue-300 dark:border-blue-800" 
                        : "border-gray-500 text-gray-700 bg-gray-50 dark:bg-gray-800/50 dark:text-gray-400 dark:border-gray-700"
                    )}
                  >
                    {port.category}
                  </Badge>
                </TableCell>

                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <span 
                      className={cn(
                        "text-xs font-medium w-12 text-right",
port.isActive ? "text-green-600 dark:text-green-400" : "text-muted-foreground"                      )}
                    >
                      {port.isActive ? "Enabled" : "Disabled"}
                    </span>
                    <Switch
                      checked={port.isActive}
                      onCheckedChange={() => toggleStatus(port.id)}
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