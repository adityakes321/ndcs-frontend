import { Label } from "@/components/ui/label";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";

interface SelectTenantProps {
    value: string;
    onChange: (value: string) => void;
}

export default function SelectTenant({ value, onChange }: SelectTenantProps) {
    return (
        <div className="space-y-2.5">
            <Label className="text-sm font-semibold text-gray-700 flex items-center">
                Tenant <span className="text-red-500 ml-1">*</span>
            </Label>
            <Select value={value} onValueChange={onChange}>
                <SelectTrigger className="h-11 border-gray-300 focus:border-[#0066cc] focus:ring-[#0066cc]/20">
                    <SelectValue placeholder="-- Select Tenant --" />
                </SelectTrigger>
                <SelectContent className="z-[9999] bg-white">
                    <SelectItem value="Central">Central</SelectItem>
                    <SelectItem value="State Delhi">State Delhi</SelectItem>
                    <SelectItem value="State Maharashtra">State Maharashtra</SelectItem>
                </SelectContent>
            </Select>
        </div>
    );
}
