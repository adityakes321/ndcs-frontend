import { useState, useEffect } from "react";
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
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { 
  Plus, 
  Loader2, 
  Pencil, 
  Trash2, 
  UserCog, 
  Edit,
  UserX,
  UserCheck
} from "lucide-react";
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
    actions: true,
  });

  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        let response = await axiosInstance.get("/organizations");
        organisationsData = response.data.data;
        // console.log("Organizations data:", organisationsData);
        setOrgs(organisationsData);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching organizations data:", error);
      }
    };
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
    Status: org.status === 1 ? "Active" : "Inactive",
  }));

  const toggleStatus = (id: string) => {
    setOrgs((prevOrgs) =>
      prevOrgs.map((org) =>
        org._id === id ? { ...org, status: org.status === 1 ? 0 : 1 } : org
      )
    );
  };

  return (
    <div className="h-full flex flex-col space-y-6 p-2 md:p-6">
 
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Organizations
          </h1>
         
        </div>
        <Button className="bg-[#244855] hover:bg-[#1a3641]">
          <Plus className="mr-2 h-4 w-4" /> Add Organization
        </Button>
      </div>


      <Card className="shadow-sm border-gray-200 flex-1 flex flex-col overflow-hidden">
        <CardHeader className="pb-4">
          <CardTitle>All Organizations</CardTitle>
          <CardDescription>
            Showing {filteredOrgs.length} records
          </CardDescription>
        </CardHeader>

        <CardContent className="flex-1 flex flex-col min-h-0">
  <TableToolbar
    data={formattedExportData}
    searchQuery={searchQuery}
    setSearchQuery={setSearchQuery}
    visibleColumns={visibleColumns}
    setVisibleColumns={setVisibleColumns}
  />

  <div className="rounded-md border border-gray-200 overflow-x-auto flex-1">
    <Table className="min-w-[800px]">
      <TableHeader className="bg-gray-50 dark:bg-slate-900 sticky top-0 z-10">
        <TableRow>
          {visibleColumns.serialNo && <TableHead>S.No</TableHead>}
          {visibleColumns.name && <TableHead>Organization Name</TableHead>}
          {visibleColumns.status && <TableHead>Status</TableHead>}
          {visibleColumns.actions && <TableHead className="text-right">Actions</TableHead>}
        </TableRow>
      </TableHeader>
      <TableBody>
        {loading ? (
          <TableRow>
            <TableCell colSpan={4} className="h-24 text-center">
              <div className="flex items-center justify-center gap-2">
                <Loader2 className="h-4 w-4 animate-spin" /> Loading...
              </div>
            </TableCell>
          </TableRow>
        ) : filteredOrgs.length === 0 ? (
          <TableRow>
            <TableCell colSpan={4} className="h-24 text-center text-muted-foreground">
              No records found.
            </TableCell>
          </TableRow>
        ) : (
          filteredOrgs.map((org, index) => (
            <TableRow key={org._id}>
              {visibleColumns.serialNo && <TableCell>{index + 1}</TableCell>}
              {visibleColumns.name && <TableCell>{org.organisation_name}</TableCell>}
              {visibleColumns.status && (
                <TableCell>
                  <Badge className={cn("text-sm px-3 py-1 rounded-full", org.status === 1 ? "bg-[#90AEAD]" : "bg-gray-100 text-gray-700")}>
                    {org.status === 1 ? "Active" : "Inactive"}
                  </Badge>
                </TableCell>
              )}
              {visibleColumns.actions && (
                <TableCell className="text-right">
                  <div className="flex items-center justify-end gap-1">
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-500 hover:text-white hover:bg-[#90AEAD]">
                      <Edit className="h-4 w-4" />
                    </Button>
                    
                    <button
                      onClick={() => toggleStatus(org._id)}
                      className={cn("p-2 rounded-md transition-colors ", org.status === 1 ? "text-red-600 hover:bg-red-50" : "text-green-600 hover:bg-gray-100")}
                      title="Toggle Status"
                    >
                      {org.status === 1 ? <UserX className="h-4 w-4" /> : <UserCheck className="h-4 w-4" />}
                    </button>

                 
                    <button className="p-2 rounded-md transition-colors hover:bg-[#E64833] group text-gray-500" title="Delete">
                      <Trash2 className="h-4 w-4 group-hover:text-white" />
                    </button>
                  </div>
                </TableCell>
              )}
            </TableRow>
          ))
        )}
      </TableBody>
    </Table>
  </div>
</CardContent>
      </Card>
    </div>
  );
}

export default Organizations;