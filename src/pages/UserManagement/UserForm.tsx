import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button.tsx";
import { useToast } from "@/hooks/use-toast.ts";
import { X, CheckCircle, Home, ChevronRight } from "lucide-react";

import NameInput from "@/components/ui/inputs/NameInput.tsx";
import EmailInput from "@/components/ui/inputs/EmailInput.tsx";

import SelectDropdown from "@/components/ui/SelectDropdown.tsx";
import {Tenant} from "@/pages/UserManagement/Tenant.tsx";
import { Roles } from "./Roles";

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
<div className="fade-in animate-in slide-in-from-bottom-4 duration-300 h-full flex flex-col bg-white dark:bg-slate-950">
      

            <div className="flex-1 flex flex-col">

<div className="bg-[#244855] px-4 py-4 md:px-8 md:py-5 flex flex-col md:flex-row justify-between items-start md:items-center text-white shrink-0 gap-3">                 <div>
                        <h2 className="text-lg md:text-xl font-bold tracking-tight">
                            {initialData ? "Edit User Details" : "Add New User"}
                        </h2>
                        <p className="text-white text-xs md:text-sm mt-1">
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

<div className="p-4 md:p-8 bg-white dark:bg-slate-950 flex-1 overflow-y-auto">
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

<div className="bg-gray-50 dark:bg-slate-900 px-4 py-4 md:px-8 md:py-5 border-t border-gray-100 dark:border-slate-800 flex flex-col-reverse md:flex-row items-center justify-between shrink-0 gap-4">
<div className="text-xs text-muted-foreground bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 px-3 py-1 rounded-full border border-blue-100 dark:border-blue-800 w-full md:w-auto text-center">                        Fields marked with <span className="text-red-500 font-bold">*</span> are mandatory
                    </div>
                    <div className="flex gap-4 w-full md:w-auto">
                   
                        <Button
                            className="flex-1 md:flex-none bg-[#008d8d] hover:bg-[#244855] text-white min-w-[140px] h-11 shadow-sm"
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
