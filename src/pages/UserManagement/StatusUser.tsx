import { Button } from "@/components/ui/button.tsx";
import { UserCheck, UserX } from "lucide-react";

interface StatusUserProps {
    status: "active" | "inactive";
    onClick: () => void;
}

export default function StatusUser({ status, onClick }: StatusUserProps) {
    return (
        <Button
            variant="ghost"
            size="icon"
            // Fixed the hover:bg syntax by adding '-' and '#'
            className={`h-8 w-8 transition-colors ${
                status === 'active' 
                    ? 'text-orange-600 hover:text-white hover:bg-[#244855]' // Light red/orange tint bg
                    : 'text-green-600 hover:text-white hover:bg-[#244855]'   // Light green tint bg
            }`}
            onClick={onClick}
            title={status === 'active' ? "Deactivate User" : "Activate User"}
        >
            {status === "active" ? (
                <UserX className="h-4 w-4" />
            ) : (
                <UserCheck className="h-4 w-4" />
            )}
        </Button>
    );
}