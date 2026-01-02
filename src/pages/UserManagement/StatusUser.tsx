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
            className={`h-8 w-8 ${status === 'active' ? 'text-orange-600 hover:text-orange-700' : 'text-green-600 hover:text-green-700'}`}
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
