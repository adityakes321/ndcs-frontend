import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button.tsx";
import { useToast } from "@/hooks/use-toast.ts";
import { X, CheckCircle, Home, ChevronRight } from "lucide-react";

import NameInput from "@/components/ui/inputs/NameInput.tsx";
import EmailInput from "@/components/ui/inputs/EmailInput.tsx";

import SelectDropdown from "@/components/ui/SelectDropdown.tsx";
import {Roles} from "@/pages/UserManagement/Roles.tsx"
import {Tenant} from "@/pages/UserManagement/Tenant.tsx";

export interface User {
    id: string;
    name: string;
    email: string;
    role: string;
    tenant: string;
    status: "active" | "inactive";
    lastActive: string;
}

interface UserFormProps {
    initialData: User | null;
    onSave: (user: User) => void;
    onCancel: () => void;
}

export default function UserForm({ initialData, onSave, onCancel }: UserFormProps) {
    const [formData, setFormData] = useState<User>({
        id: "",
        name: "",
        email: "",
        role: "",
        tenant: "",
        status: "active",
        lastActive: "Just now",
    });

    const { toast } = useToast();

    useEffect(() => {
        if (initialData) {
            setFormData(initialData);
        } else {
            setFormData({
                id: Math.random().toString(36).substring(2, 9),
                name: "",
                email: "",
                role: "",
                tenant: "",
                status: "active",
                lastActive: "Just now",
            });
        }
    }, [initialData]);

    const handleSubmit = () => {
        if (!formData.name || !formData.email || !formData.role || !formData.tenant) {
            toast({
                title: "Validation Error",
                description: "Please fill in all required fields marked with *",
                variant: "destructive",
            });
            return;
        }
        onSave(formData);
    };

    const updateField = (field: keyof User, value: string) => {
        setFormData((prev) => ({ ...prev, [field]: value }));
    };

    return (
        <div className="fade-in animate-in slide-in-from-bottom-4 duration-300 h-full flex flex-col bg-white">

            <div className="flex items-center gap-2 text-sm text-muted-foreground py-3 px-4 md:px-6 border-b border-gray-100 shrink-0 overflow-x-auto whitespace-nowrap">
                <Button
                    variant="ghost"
                    className="h-auto p-0 hover:bg-transparent hover:text-primary"
                    onClick={onCancel}
                >
                    <Home className="w-4 h-4 mr-1" /> User Management
                </Button>
                <ChevronRight className="w-4 h-4" />
                <span className="text-primary font-semibold">
                  {initialData ? "Edit User" : "Add New User"}
                </span>
            </div>

            <div className="flex-1 flex flex-col">

                <div className="bg-gray-500 px-4 py-4 md:px-8 md:py-5 flex flex-col md:flex-row justify-between items-start md:items-center text-white shrink-0 gap-3">
                    <div>
                        <h2 className="text-lg md:text-xl font-bold tracking-tight">
                            {initialData ? "Edit User Details" : "Add New User"}
                        </h2>
                        <p className="text-blue-100 text-xs md:text-sm mt-1">
                            {initialData ? " Update the details of the user here. Click Update User when you're done." :"Enter the details of the new user here. Click Create User when you're done."}
                        </p>
                    </div>
                    <div
                        className="self-end md:self-auto bg-white/10 p-2 rounded-full cursor-pointer hover:bg-white/20 transition-all"
                        onClick={onCancel}
                    >
                        <X className="h-5 w-5" />
                    </div>
                </div>

                <div className="p-4 md:p-8 bg-white flex-1 overflow-y-auto">
                    <div className="max-w-7xl grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 md:gap-y-8">

                        <NameInput
                            value={formData.name}
                            onChange={(val) => updateField('name', val)}
                        />

                        <EmailInput
                            value={formData.email}
                            onChange={(val) => updateField('email', val)}
                        />

                        <SelectDropdown
                            label="Role"
                            value={formData.role}
                            onChange={(val) => updateField('role', val)}
                            options={Roles}
                            placeholder="-- Select Role --"
                        />
                        <SelectDropdown
                            label="Tenant"
                            value={formData.tenant}
                            onChange={(val) => updateField('tenant', val)}
                            options={Tenant}
                            placeholder="-- Select Tenant --"
                        />

                    </div>
                </div>

                <div className="bg-gray-50 px-4 py-4 md:px-8 md:py-5 border-t border-gray-100 flex flex-col-reverse md:flex-row items-center justify-between shrink-0 gap-4">
                    <div className="text-xs text-muted-foreground bg-blue-50 text-blue-700 px-3 py-1 rounded-full border border-blue-100 w-full md:w-auto text-center">
                        Fields marked with <span className="text-red-500 font-bold">*</span> are mandatory
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                        <Button
                            variant="outline"
                            className="flex-1 md:flex-none min-w-[120px] h-11 border-gray-300 hover:bg-gray-100 text-gray-700"
                            onClick={onCancel}
                        >
                            <X className="w-4 h-4 mr-2" /> Cancel
                        </Button>
                        <Button
                            className="flex-1 md:flex-none bg-[#0066cc] hover:bg-[#0052a3] text-white min-w-[140px] h-11 shadow-sm"
                            onClick={handleSubmit}
                        >
                            <CheckCircle className="w-4 h-4 mr-2" />
                            {initialData ? "Update User" : "Create User"}
                        </Button>
                    </div>
                </div>
            </div>
        </div>
    );
}
