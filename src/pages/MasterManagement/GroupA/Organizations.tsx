import { useState, useEffect } from "react";
import axios from "axios";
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
import { useToast } from "@/components/ui/use-toast";
import { Plus, Loader2 } from "lucide-react";
import TableToolbar from "@/components/ui/TableToolBar";
import { axiosInstance } from "@/lib/axios";


interface Organization {
  _id: string;
  organisation_name: string;
  organisation_code: string;
  status: number;
}

var organisationsData: Organization[] = [];

function Organizations() {
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);

  const [searchQuery, setSearchQuery] = useState("");
  const [visibleColumns, setVisibleColumns] = useState({
    serialNo: true,
    name: true,
    status: true,
  });

  const { toast } = useToast();

  

  useEffect((

  ) => {
    const fetchOrganizations = async () => {
      try {
        let response = await axiosInstance.get('/organizations');
        organisationsData = response.data.data;
         console.log("Organizations data:", organisationsData);
        setOrgs(organisationsData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching organizations data:", error);
      }
    }
    fetchOrganizations();
  }, []);

  const filteredOrgs = orgs.filter((org) =>
    Object.values(org).some((val) =>
      String(val).toLowerCase().includes(searchQuery.toLowerCase())
    )
  );
  const formattedExportData = filteredOrgs.map((org, index) => ({
    "S.No": index + 1,
    "Organization Name": org.organisation_name,
    "Status": org.status === 1 ? "Active" : "Inactive",
  }));

  const toggleStatus = (id: string) => {
    setOrgs((prevOrgs) =>
      prevOrgs.map((org) =>
        org._id === id
          ? { ...org, status: org.status === 1 ? 0 : 1 }
          : org
      )
    );
  };

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Organizations</h1>
        </div>
        <Button className="bg-[#244855] hover:bg-[#1a3641]">
          <Plus className="mr-2 h-4 w-4" /> Add Organization
        </Button>
      </div>

      <TableToolbar
        data={formattedExportData}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        visibleColumns={visibleColumns}
        setVisibleColumns={setVisibleColumns}
      />

      <div className="rounded-md border bg-card text-card-foreground shadow-sm">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              {visibleColumns.serialNo && <TableHead className="w-[80px]">S.No</TableHead>}
              {visibleColumns.name && <TableHead>Organization Name</TableHead>}
              {visibleColumns.status && <TableHead className="text-right">Status</TableHead>}
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Loading data...
                  </div>
                </TableCell>
              </TableRow>
            ) : filteredOrgs.length === 0 ? (
              <TableRow>
                <TableCell colSpan={3} className="h-24 text-center text-muted-foreground">
                  No records found matching "{searchQuery}"
                </TableCell>
              </TableRow>
            ) : (
              filteredOrgs.map((org, index) => (
                <TableRow key={org._id}>
                  {visibleColumns.serialNo && <TableCell className="font-medium">{index + 1}</TableCell>}

                  {visibleColumns.name && <TableCell>{org.organisation_name}</TableCell>}

                  {visibleColumns.status && (
                    <TableCell className="text-right">
                      <div className="flex items-center justify-end gap-2">
                        <span
                          className={cn(
                            "text-xs font-medium w-12 text-right",
                            org.status === 1 ? "text-green-600 dark:text-green-400" : "text-muted-foreground"
                          )}
                        >
                          {org.status === 1 ? "Active" : "Inactive"}
                        </span>
                        <Switch
                          checked={org.status === 1}
                          onCheckedChange={() => toggleStatus(org._id)}
                          className="data-[state=checked]:bg-green-600"
                        />
                      </div>
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}

export default Organizations;