import { useState } from "react";
import { Badge } from "@/components/ui/badge.tsx";
import { useToast } from "@/hooks/use-toast.ts";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Button } from "@/components/ui/button.tsx";
import { Search, Trash2 } from "lucide-react";
import TableToolbar from "@/components/ui/TableToolBar.tsx";

// --- BREADCRUMB IMPORTS ---
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbLink,
    BreadcrumbList,
    BreadcrumbPage,
    BreadcrumbSeparator,
} from "@/components/ui/breadcrumb";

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

    const filteredUsers = users.filter((user) =>
        Object.values(user).some((val) =>
            String(val).toLowerCase().includes(searchQuery.toLowerCase())
        )
    );

    return (
        <div className="h-full flex flex-col space-y-6 p-2 md:p-6">
            
            {/* --- BREADCRUMB SECTION --- */}
            <Breadcrumb className="mb-2">
                <BreadcrumbList>
                    <BreadcrumbItem>
                        <BreadcrumbLink href="/">Home</BreadcrumbLink>
                    </BreadcrumbItem>
                    <BreadcrumbSeparator />
                    <BreadcrumbItem>
                        {currentView === "list" ? (
                            <BreadcrumbPage>User Management</BreadcrumbPage>
                        ) : (
                            <BreadcrumbLink 
                                className="cursor-pointer" 
                                onClick={() => setCurrentView("list")}
                            >
                                User Management
                            </BreadcrumbLink>
                        )}
                    </BreadcrumbItem>
                    {currentView === "form" && (
                        <>
                            <BreadcrumbSeparator />
                            <BreadcrumbItem>
                                <BreadcrumbPage>
                                    {editingUser ? `Edit User: ${editingUser.name}` : "Add New User"}
                                </BreadcrumbPage>
                            </BreadcrumbItem>
                        </>
                    )}
                </BreadcrumbList>
            </Breadcrumb>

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
                <div className="flex-1 border border-gray-200 rounded-lg bg-white dark:bg-slate-950">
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
                        <TableToolbar 
                            data={filteredUsers}
                            searchQuery={searchQuery}
                            setSearchQuery={setSearchQuery}
                            visibleColumns={visibleColumns}
                            setVisibleColumns={setVisibleColumns}
                        />

                        <div className="rounded-md border border-gray-200 overflow-x-auto flex-1 mt-4">
                            <Table className="min-w-[800px]">
                                <TableHeader className="bg-gray-50 dark:bg-slate-900 sticky top-0 z-10">
                                    <TableRow>
                                        {/* Added text-center to all TableHead components */}
                                        {visibleColumns.name && <TableHead className="text-center">Name</TableHead>}
                                        {visibleColumns.email && <TableHead className="text-center">Email</TableHead>}
                                        {visibleColumns.role && <TableHead className="text-center">Role</TableHead>}
                                        {visibleColumns.tenant && <TableHead className="text-center">Tenant</TableHead>}
                                        {visibleColumns.status && <TableHead className="text-center">Status</TableHead>}
                                        {visibleColumns.actions && <TableHead className="text-center">Actions</TableHead>}
                                    </TableRow>
                                </TableHeader>
                                <TableBody>
                                    {filteredUsers.map((user) => (
                                        <TableRow key={user.id}>
                                            {/* Added text-center to all TableCell components */}
                                            {visibleColumns.name && <TableCell className="font-medium text-center">{user.name}</TableCell>}
                                            {visibleColumns.email && <TableCell className="text-center">{user.email}</TableCell>}
                                            {visibleColumns.role && (
                                                <TableCell className="text-center">
                                                    <Badge variant="outline" className="capitalize">
                                                        {user.role.replace("_", " ")}
                                                    </Badge>
                                                </TableCell>
                                            )}
                                            {visibleColumns.tenant && <TableCell className="text-center">{user.tenant}</TableCell>}
                                            {visibleColumns.status && (
                                                <TableCell className="text-center">
                                                    <Badge className={`text-sm px-3 py-1 rounded-full ${user.status === "active" ? "bg-[#90AEAD] text-white" : "bg-gray-100 text-gray-700"}`}>
                                                        {user.status}
                                                    </Badge>
                                                </TableCell>
                                            )}
                                            {visibleColumns.actions && (
                                                <TableCell>
                                                    {/* Changed justify-end to justify-center */}
                                                    <div className="flex justify-center gap-1">
                                                        <EditUser onClick={() => handleEditClick(user)} />
                                                        <StatusUser status={user.status} onClick={() => handleToggleStatus(user.id, user.status)} />
                                                        <button 
                                                            className="p-2 rounded-md transition-colors hover:bg-[#E64833] group" 
                                                            onClick={() => handleDeleteClick(user)}
                                                        >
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