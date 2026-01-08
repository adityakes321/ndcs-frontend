import { Button } from "@/components/ui/button.tsx";
import { Plus } from "lucide-react";

interface AddUserProps {
    onClick: () => void;
}

export default function AddUser({ onClick }: AddUserProps) {
    return (
        <Button
            className="w-full md:w-auto bg-[#244855] hover:bg-[#90AEAD] text-white flexshadow-md h-10 px-6"
            onClick={onClick}
        >
            <Plus className="mr-2 h-4 w-4" /> Add User
        </Button>
    );
}
