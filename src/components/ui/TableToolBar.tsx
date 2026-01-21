import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Search, FileText, Copy, Columns, FileSpreadsheet } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
import { useToast } from "@/hooks/use-toast";

// UPDATED INTERFACE: matches the props you are passing in the main file
interface TableToolbarProps {
    data: any[];                            // Changed to 'any[]' so it works for Users, Orgs, & Ports
    searchQuery: string;                    // The search text
    setSearchQuery: (query: string) => void;// The function to update search text
    visibleColumns: any;
    setVisibleColumns: any
}

export default function TableToolbar({ 
    data, 
    searchQuery, 
    setSearchQuery, 
    visibleColumns, 
    setVisibleColumns 
}: TableToolbarProps) {
    
    const { toast } = useToast();

    // --- Export Logic (Updated to be Dynamic for any Data) ---
    
    const handleExportClipboard = () => {
        navigator.clipboard.writeText(JSON.stringify(data));
        toast({ title: "Copied", description: "Data copied to clipboard." });
    };

    const handleExportPDF = () => {
        if (data.length === 0) {
             toast({ title: "Error", description: "No data to export." });
             return;
        }
        const doc = new jsPDF();
        
        // Dynamically get headers from the first item in the data
        const headers = Object.keys(data[0]).map(key => key.toUpperCase());
        const body = data.map(item => Object.values(item));

        autoTable(doc, { 
            head: [headers], 
            body: body 
        });
        doc.save("export_data.pdf");
    };

    const handleExportExcel = () => {
        if (data.length === 0) return;
        
        // specific mapping is removed so it works for Organization/Port tables too
        const ws = XLSX.utils.json_to_sheet(data);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Sheet1");
        XLSX.writeFile(wb, "export_data.xlsx");
    };

    return (
        <div className="flex flex-col md:flex-row gap-4 mb-6 justify-between items-start md:items-center bg-gray-50 dark:bg-slate-900/50 p-3 rounded-lg border border-gray-100 dark:border-slate-800">
            {/* Search Input */}
            <div className="relative w-full md:w-80">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-800" />
                <Input 
                    placeholder="Search..." 
                    value={searchQuery} 
                    onChange={(e) => setSearchQuery(e.target.value)} 
                    className="pl-9 bg-white dark:bg-slate-950 dark:text-white dark:border-slate-700" 
                />
            </div>

            {/* Actions Buttons */}
            <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                <Button variant="outline" size="sm" className="hover:text-white hover:bg-[#244855]" onClick={handleExportClipboard}>
                    <Copy className="mr-2 h-4 w-4" /> Copy
                </Button>
                
                <Button variant="outline" size="sm" className="hover:text-white hover:bg-[#244855]" onClick={handleExportPDF}>
                    <FileText className="mr-2 h-4 w-4" /> PDF
                </Button>
                
                <Button variant="outline" size="sm" className="hover:text-white hover:bg-[#244855]" onClick={handleExportExcel}>
                    <FileSpreadsheet className="mr-2 h-4 w-4" /> Excel
                </Button>

                {/* Column Toggle */}
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="sm" className="hover:text-white hover:bg-[#244855]">
                            <Columns className="mr-2 h-4 w-4" /> Columns
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                        {Object.keys(visibleColumns).map(col => (
                            <DropdownMenuCheckboxItem 
                                key={col} 
                                checked={visibleColumns[col]} 
                                className="focus:text-white focus:bg-[#244855]" 
                                onCheckedChange={(val) => setVisibleColumns({ ...visibleColumns, [col]: !!val })}
                            >
                                {col.toUpperCase()}
                            </DropdownMenuCheckboxItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>
    );
}