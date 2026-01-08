import { Button } from "@/components/ui/button.tsx";
import { Edit } from "lucide-react";

interface EditUserProps {
    onClick: () => void;
}

export default function EditUser({ onClick }: EditUserProps) {
    return (
        <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-gray-500 hover:text-white hover:bg-[#90AEAD]"
            onClick={onClick}
        >
            <Edit className="h-4 w-4" />
        </Button>
    );
}
