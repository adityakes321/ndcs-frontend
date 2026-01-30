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
import { Switch } from "@/components/ui/switch";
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
  Edit,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import TableToolbar from "@/components/ui/TableToolBar";
import { axiosInstance } from "@/lib/axios";
import { useToast } from "@/components/ui/use-toast";

import { DeleteOrganizationButton } from "./DeleteOrganizations";

interface Organization {
  _id: string;
  organisation_name: string;
  organisation_code: string;
  status: number;
}

function Organizations() {
  const [orgs, setOrgs] = useState<Organization[]>([]);
  const [loading, setLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleColumns, setVisibleColumns] = useState({
    serialNo: true,
    name: true,
    status: true,
    actions: true,
  });

  const { toast } = useToast();

  useEffect(() => {
    const fetchOrganizations = async () => {
      try {
        const response = await axiosInstance.get("/organizations");
        setOrgs(response.data.data || []);
      } catch (error) {
        console.error("Error fetching organizations data:", error);
        toast({
          variant: "destructive",
          title: "Error",
          description: "Failed to fetch organizations.",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchOrganizations();
  }, [toast]);

  const filteredOrgs = orgs.filter((org) =>
    Object.values(org).some((val) =>
      String(val).toLowerCase().includes(searchQuery.toLowerCase())
    )
  );

  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery]);

  const totalPages = Math.ceil(filteredOrgs.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = startIndex + itemsPerPage;
  const paginatedOrgs = filteredOrgs.slice(startIndex, endIndex);

  const formattedExportData = filteredOrgs.map((org, index) => ({
    "S.No": index + 1,
    "Organization Name": org.organisation_name,
    Status: org.status === 1 ? "Active" : "Inactive",
  }));

  const toggleStatus = async (id: string, currentStatus: number) => {
    setUpdatingId(id);
    const newStatus = currentStatus === 1 ? 0 : 1;

    try {
      await axiosInstance.patch(`/organizations/${id}`, {
        status: newStatus
      });

      setOrgs((prevOrgs) =>
        prevOrgs.map((org) =>
          org._id === id ? { ...org, status: newStatus } : org
        )
      );

      toast({
        title: "Success",
        description: `Organization ${newStatus === 1 ? "activated" : "deactivated"} successfully.`,
      });

    } catch (error) {
      console.error("Error updating status:", error);
      toast({
        variant: "destructive",
        title: "Update Failed",
        description: "Could not update organization status.",
      });
    } finally {
      setUpdatingId(null);
    }
  };

  const handleDeleteSuccess = (deletedId: string) => {
    setOrgs((prev) => prev.filter((item) => item._id !== deletedId));

    if (paginatedOrgs.length === 1 && currentPage > 1) {
      setCurrentPage((prev) => prev - 1);
    }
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
            Showing {filteredOrgs.length > 0 ? startIndex + 1 : 0}-
            {Math.min(endIndex, filteredOrgs.length)} of {filteredOrgs.length} records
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

          <div className="rounded-md border border-gray-200 overflow-x-auto flex-1 mt-4">
            <Table className="min-w-[800px]">
              <TableHeader className="bg-gray-50 dark:bg-slate-900 sticky top-0 z-10">
                <TableRow>
                  {visibleColumns.serialNo && (
                    <TableHead className="text-center font-bold text-gray-900 dark:text-gray-100">
                      S.No
                    </TableHead>
                  )}
                  {visibleColumns.name && (
                    <TableHead className="text-center font-bold text-gray-900 dark:text-gray-100">
                      Organization Name
                    </TableHead>
                  )}
                  {visibleColumns.status && (
                    <TableHead className="text-center font-bold text-gray-900 dark:text-gray-100">
                      Status
                    </TableHead>
                  )}
                  {visibleColumns.actions && (
                    <TableHead className="text-center font-bold text-gray-900 dark:text-gray-100">
                      Actions
                    </TableHead>
                  )}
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
                  paginatedOrgs.map((org, index) => (
                    <TableRow key={org._id}>
                      {visibleColumns.serialNo && (
                        <TableCell className="text-center">
                          {startIndex + index + 1}
                        </TableCell>
                      )}
                      {visibleColumns.name && (
                        <TableCell className="text-center">
                          {org.organisation_name}
                        </TableCell>
                      )}

                      {visibleColumns.status && (
                        <TableCell>
                          <div className="flex items-center justify-center gap-2">
                            {updatingId === org._id ? (
                              <Loader2 className="h-4 w-4 animate-spin text-gray-500" />
                            ) : (
                              <Switch
                                checked={org.status === 1}
                                onCheckedChange={() => toggleStatus(org._id, org.status)}
                                className="data-[state=checked]:bg-[#E64833] h-5 w-10 bg-gray-200"
                              />
                            )}
                            <span className={cn(
                              "text-sm font-medium",
                              org.status === 1 ? "text-[#E64833]" : "text-gray-400"
                            )}>
                              {org.status === 1 ? "Active" : "Inactive"}
                            </span>
                          </div>
                        </TableCell>
                      )}

                      {visibleColumns.actions && (
                        <TableCell>
                          <div className="flex items-center justify-center gap-1">
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-8 w-8 text-gray-500 hover:text-white hover:bg-[#90AEAD]"
                            >
                              <Edit className="h-4 w-4" />
                            </Button>

                            <DeleteOrganizationButton
                              orgId={org._id}
                              orgName={org.organisation_name}
                              onDeleteSuccess={handleDeleteSuccess}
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

          {!loading && filteredOrgs.length > 0 && (
            <div className="flex items-center justify-between py-4 border-t border-gray-200 mt-auto">
              <div className="text-sm text-gray-500">
                Page {currentPage} of {totalPages}
              </div>
              <div className="flex items-center space-x-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
                  disabled={currentPage === 1}
                >
                  <ChevronLeft className="h-4 w-4 mr-1" />
                  Previous
                </Button>

                <div className="hidden sm:flex gap-1">
                  {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                    let pageNum = i + 1;
                    if (totalPages > 5) {
                      if (currentPage > 3) {
                        pageNum = currentPage - 2 + i;
                      }
                      if (pageNum > totalPages) return null;
                    }

                    return (
                      <Button
                        key={pageNum}
                        variant={currentPage === pageNum ? "default" : "outline"}
                        size="sm"
                        className={currentPage === pageNum ? "bg-[#244855] hover:bg-[#1a3641]" : ""}
                        onClick={() => setCurrentPage(pageNum)}
                      >
                        {pageNum}
                      </Button>
                    );
                  })}
                </div>

                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
                  disabled={currentPage === totalPages}
                >
                  Next
                  <ChevronRight className="h-4 w-4 ml-1" />
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

export default Organizations;