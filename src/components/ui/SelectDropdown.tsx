import { Label } from "@/components/ui/label.tsx";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select.tsx";

interface Option {
    value: string;
    label: string;
}

interface SelectInputProps {
    label: string;
    value: string;
    onChange: (value: string) => void;
    options: Option[];
    placeholder?: string;
}

export default function SelectInput({ label, value, onChange, options, placeholder = "-- Select --" }: SelectInputProps) {
    return (
        <div className="space-y-2.5">
            <Label className="text-sm font-semibold text-gray-700 flex items-center">
                {label} <span className="text-red-500 ml-1">*</span>
            </Label>
            <Select value={value} onValueChange={onChange}>
                <SelectTrigger className="h-11 border-gray-300 focus:border-[#0066cc] focus:ring-[#0066cc]/20">
                    <SelectValue placeholder={placeholder} />
                </SelectTrigger>
                <SelectContent className="z-[9999] bg-white">
                    {options.map((option) => (
                        <SelectItem key={option.value} value={option.value}>
                            {option.label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    );
}
