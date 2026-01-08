import { Input } from "@/components/ui/input.tsx";
import { Label } from "@/components/ui/label.tsx";

interface EmailInputProps {
    value: string;
    onChange: (value: string) => void;
}

export default function EmailInput({ value, onChange }: EmailInputProps) {
    return (
        <div className="space-y-2.5">
            <Label className="text-sm font-semibold text-gray-700 flex items-center">
                Email Address <span className="text-red-500 ml-1">*</span>
            </Label>
            <Input
                type="email"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="name@gmail.com"
                className="h-11 border-gray-300 focus:border-[#0066cc] focus:ring-[#0066cc]/20"
            />
        </div>
    );
}
