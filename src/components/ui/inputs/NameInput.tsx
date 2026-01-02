import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";

interface NameInputProps {
    value: string;
    onChange: (value: string) => void;
}

export default function NameInput({ value, onChange }: NameInputProps) {
    return (
        <div className="space-y-2.5">
            <Label className="text-sm font-semibold text-gray-700 flex items-center">
                Full Name <span className="text-red-500 ml-1">*</span>
            </Label>
            <Input
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Name"
                className="h-11 border-gray-300 focus:border-[#0066cc] focus:ring-[#0066cc]/20"
            />
        </div>
    );
}
