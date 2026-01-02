import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface SelectRoleProps {
    value: string;
    onChange: (value: string) => void;
}

export default function SelectRole({ value, onChange }: SelectRoleProps) {
    return (
        <div className="space-y-2.5">
            <Label className="text-sm font-semibold text-gray-700 flex items-center">
                Role <span className="text-red-500 ml-1">*</span>
            </Label>
            <Select value={value} onValueChange={onChange}>
                <SelectTrigger className="h-11 border-gray-300 focus:border-[#0066cc] focus:ring-[#0066cc]/20">
                    <SelectValue placeholder="-- Select Role --" />
                </SelectTrigger>
                <SelectContent className="z-[9999] bg-white">
                    <SelectItem value="admin">Admin</SelectItem>
                    <SelectItem value="content_manager">Content Manager</SelectItem>
                    <SelectItem value="moderator">Moderator</SelectItem>
                    <SelectItem value="end_user">End User</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
}
