import { useState } from "react";
import { Badge } from "@/components/ui/badge.tsx";
import { useToast } from "@/hooks/use-toast.ts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Button } from "@/components/ui/button.tsx";
import {
    DropdownMenu,
    DropdownMenuCheckboxItem,
    DropdownMenuContent,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu.tsx";
import { Search, FileText, Copy, Columns, FileSpreadsheet, Trash2 } from "lucide-react";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";

import UserForm, { User } from "./UserForm.tsx";
import AddUser from "./AddUser.tsx";
import EditUser from "./EditUser.tsx";
import StatusUser from "./StatusUser.tsx";
import DeleteUser from "./DeleteUser.tsx";

const MOCK_USERS: User[] = [
    { id: "1", name: "Rajesh Kumar", email: "rajesh.kumar@gov.in", role: "admin", tenant: "Central", status: "active", lastActive: "2 hours ago" },
    { id: "2", name: "Priya Sharma", email: "priya.sharma@gov.in", role: "content_manager", tenant: "Central", status: "active", lastActive: "5 hours ago" },
    { id: "3", name: "Amit Patel", email: "amit.patel@gov.in", role: "end_user", tenant: "State Delhi", status: "active", lastActive: "1 day ago" },
];

export default function UserManagementMain() {
    const [users, setUsers] = useState<User[]>(MOCK_USERS);
    const [currentView, setCurrentView] = useState<"list" | "form">("list");
    const [editingUser, setEditingUser] = useState<User | null>(null);

    const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
    const [userToDelete, setUserToDelete] = useState<User | null>(null);

    const [searchQuery, setSearchQuery] = useState("");
    const [visibleColumns, setVisibleColumns] = useState({ name: true, email: true, role: true, tenant: true, status: true, actions: true });

    const { toast } = useToast();


    const handleAddClick = () => {
        setEditingUser(null);
        setCurrentView("form");
    };

    const handleEditClick = (user: User) => {
        setEditingUser(user);
        setCurrentView("form");
    };

    const handleFormSave = (userData: User) => {
        if (editingUser) {
            setUsers(users.map((u) => (u.id === userData.id ? userData : u)));
            toast({ title: "Updated", description: "User updated successfully." });
        } else {
            setUsers([...users, userData]);
            toast({ title: "Created", description: "New user created successfully." });
        }
        setCurrentView("list");
    };

    const handleDeleteClick = (user: User) => {
        setUserToDelete(user);
        setIsDeleteDialogOpen(true);
    };

    const confirmDelete = () => {
        if (userToDelete) {
            setUsers(users.filter((u) => u.id !== userToDelete.id));
            toast({ title: "Deleted", description: "User removed successfully.", variant: "destructive" });
        }
        setIsDeleteDialogOpen(false);
        setUserToDelete(null);
    };

    const handleToggleStatus = (id: string, current: string) => {
        setUsers(users.map(u => u.id === id ? { ...u, status: current === "active" ? "inactive" : "active" } : u));
        toast({ title: "Status Updated", description: "User status changed." });
    };


    const filteredUsers = users.filter(u => u.name.toLowerCase().includes(searchQuery.toLowerCase()) || u.email.toLowerCase().includes(searchQuery.toLowerCase()));

    const handleExportClipboard = () => {
        navigator.clipboard.writeText(JSON.stringify(filteredUsers));
        toast({ title: "Copied", description: "Data copied to clipboard." });
    };

    const handleExportPDF = () => {
        const doc = new jsPDF();
        autoTable(doc, { head: [["Name", "Email", "Role", "Tenant", "Status"]], body: filteredUsers.map(u => [u.name, u.email, u.role, u.tenant, u.status]) });
        doc.save("users.pdf");
    };

    const handleExportExcel = () => {
        const excelData = filteredUsers.map(u => ({ Name: u.name, Email: u.email, Role: u.role, Tenant: u.tenant, Status: u.status }));
        const ws = XLSX.utils.json_to_sheet(excelData);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, "Users");
        XLSX.writeFile(wb, "users.xlsx");
    };

    return (
        <div className="h-full flex flex-col space-y-6 p-2 md:p-6">

            {currentView === "list" && (
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shrink-0">
                    <div>
                        <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-gray-900 dark:text-white">User Management</h1>
                        <p className="text-sm md:text-base text-muted-foreground mt-1">Manage system users, access roles, and permissions.</p>
                    </div>
                    <AddUser onClick={handleAddClick} />
                </div>
            )}

            {currentView === "form" ? (
                <div className="flex-1 border border-gray-200 rounded-lg">
                    <UserForm
                        initialData={editingUser}
                        onSave={handleFormSave}
                        onCancel={() => setCurrentView("list")}
                    />
                </div>
            ) : (
                <Card className="shadow-sm border-gray-200 flex-1 flex flex-col overflow-hidden">
                    <CardHeader className="pb-4">
                        <CardTitle>All Users</CardTitle>
                        <CardDescription>Showing {filteredUsers.length} active records</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-1 flex flex-col min-h-0">
<div className="flex flex-col md:flex-row gap-4 mb-6 justify-between items-start md:items-center bg-gray-50/50 dark:bg-slate-900/50 p-3 rounded-lg border border-gray-100 dark:border-slate-800">                         
<div className="relative w-full md:w-80">
                                    <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
                                <Input placeholder="Search..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-9 bg-white dark:bg-slate-950 dark:text-white dark:border-slate-700" />
                            </div>
                            <div className="flex gap-2 w-full md:w-auto overflow-x-auto pb-2 md:pb-0">
                                <Button variant="outline" size="sm" className="hover:text-white hover:bg-[#244855]" onClick={handleExportClipboard}><Copy className="mr-2 h-4 w-4 hover:text-white hover:bg-[#90AEAD]" /> Copy</Button>
                                <Button variant="outline" size="sm" className="hover:text-white hover:bg-[#244855]" onClick={handleExportPDF}><FileText className="mr-2 h-4 w-4" /> PDF</Button>
                                <Button variant="outline" size="sm" className="hover:text-white hover:bg-[#244855]" onClick={handleExportExcel}><FileSpreadsheet className="mr-2 h-4 w-4" /> Excel</Button>
                                <DropdownMenu >
                                    <DropdownMenuTrigger className="hover:text-white hover:bg-[#244855]" asChild><Button variant="outline" size="sm"><Columns className="mr-2 h-4 w-4" /> Columns</Button></DropdownMenuTrigger>
                                    <DropdownMenuContent align="end">{Object.keys(visibleColumns).map(col => (<DropdownMenuCheckboxItem key={col} checked={visibleColumns[col as keyof typeof visibleColumns]} className=" focus:text-white focus:bg-[#244855]" onCheckedChange={(val) => setVisibleColumns({ ...visibleColumns, [col]: !!val })}>{col.toUpperCase()}</DropdownMenuCheckboxItem>))}</DropdownMenuContent>
                                </DropdownMenu>
                            </div>
                        </div>

                        <div className="rounded-md border border-gray-200 overflow-x-auto">
                            <Table className="min-w-[800px]">
<TableHeader className="bg-gray-50 dark:bg-slate-900">
                                        <TableRow>
                                       {visibleColumns.name && <TableHead className="dark:text-gray-300">Name</TableHead>}
                {visibleColumns.email && <TableHead className="dark:text-gray-300">Email</TableHead>}
                {visibleColumns.role && <TableHead className="dark:text-gray-300">Role</TableHead>}
                {visibleColumns.tenant && <TableHead className="dark:text-gray-300">Tenant</TableHead>}
                {visibleColumns.status && <TableHead className="dark:text-gray-300">Status</TableHead>}
                {visibleColumns.actions && <TableHead className="text-right dark:text-gray-300">Actions</TableHead>}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredUsers.map((user) => (
                                        <TableRow key={user.id}>
                                            {visibleColumns.name && <TableCell className="font-medium">{user.name}</TableCell>}
                                            {visibleColumns.email && <TableCell>{user.email}</TableCell>}
                                            {visibleColumns.role && <TableCell><Badge variant="outline" className="capitalize">{user.role.replace("_", " ")}</Badge></TableCell>}
                                            {visibleColumns.tenant && <TableCell>{user.tenant}</TableCell>}
                                            {visibleColumns.status && (
                                                <TableCell>
                                                    <Badge
                                                        className={`text-sm px-3 py-1 rounded-full ${user.status === "active"
                                                                ? "bg-[#90AEAD] text-white"
                                                                : "bg-gray-100 text-gray-700"
                                                            }`}
                                                    >
                                                        {user.status}
                                                    </Badge>
                                                </TableCell>
                                            )}                                            {visibleColumns.actions && (
                                                <TableCell>
                                                    <div className="flex justify-end gap-1">
                                                        <EditUser onClick={() => handleEditClick(user)} />

                                                        <StatusUser status={user.status} onClick={() => handleToggleStatus(user.id, user.status)} />

                                                        <button className="p-2 rounded-md transition-colors hover:bg-[#E64833] group" onClick={() => handleDeleteClick(user)} aria-label="Delete User">
                                                            <Trash2 className="h-4 w-4 group-hover:text-white" />
                                                        </button>
                                                    </div>
                                                </TableCell>
                                            )}
                                        </TableRow>
                                    ))}
                                </TableBody>
                            </Table>
                        </div>
                    </CardContent>
                </Card>
            )}

            <DeleteUser
                isOpen={isDeleteDialogOpen}
                onClose={() => setIsDeleteDialogOpen(false)}
                onConfirm={confirmDelete}
                userName={userToDelete?.name}
            />
        </div>
    );
}
