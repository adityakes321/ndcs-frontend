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

interface IndianState {
  id: number;
  name: string;
  isActive: boolean;
}

const initialStates: IndianState[] = [
  { id: 1, name: "Andhra Pradesh", isActive: true },
  { id: 2, name: "Gujarat", isActive: true },
  { id: 3, name: "Karnataka", isActive: true },
  { id: 4, name: "Kerala", isActive: true },
  { id: 5, name: "Maharashtra", isActive: true },
  { id: 6, name: "Odisha", isActive: false },
  { id: 7, name: "Tamil Nadu", isActive: true },
  { id: 8, name: "West Bengal", isActive: true },
  { id: 9, name: "Goa", isActive: false },
  { id: 10, name: "Telangana", isActive: true },
];

export default function IndianStates() {
  const [states, setStates] = useState<IndianState[]>(initialStates);

  const toggleStatus = (id: number) => {
    setStates((prevStates) =>
      prevStates.map((state) =>
        state.id === id ? { ...state, isActive: !state.isActive } : state
      )
    );
  };

  return (
    <div className="p-6">
      <div className="mb-6 flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">Indian States</h1>
        
        <Button className="bg-[#244855] hover:bg-[#1a3641] text-white">
          <Plus className="mr-2 h-4 w-4" /> Add State
        </Button>
      </div>

      
      <div className="rounded-md border bg-card text-card-foreground shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-[100px]">S.No</TableHead>
              <TableHead>State Name</TableHead>
              <TableHead className="text-right">Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {states.map((state, index) => (
              <TableRow key={state.id}>
                <TableCell className="font-medium">{index + 1}</TableCell>
                
                <TableCell>{state.name}</TableCell>
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-2">
                    <span 
                      className={cn(
                        "text-xs font-medium w-12 text-right",
                        state.isActive ? "text-green-600 dark:text-green-400" : "text-muted-foreground"
                      )}
                    >
                      {state.isActive ? "Enabled" : "Disabled"}
                    </span>
                    <Switch
                      checked={state.isActive}
                      onCheckedChange={() => toggleStatus(state.id)}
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