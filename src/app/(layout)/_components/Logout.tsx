"use client";

import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "~/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "~/components/ui/tooltip";
import { api } from "~/trpc/react";

export default function Logout() {
    const logout = api.account.logout.useMutation({
        onSuccess: () => {
            router.refresh();
        },
        onError: () => {
        },
    });
    const router = useRouter();

    async function handleClick() {
        logout.mutate();
    }

    return (
        <Tooltip>
            <TooltipTrigger asChild>
                <Button
                    size="icon"
                    variant="outline"
                    onClick={handleClick}
                >
                    <LogOut className="w-5 h-5" />
                </Button>
            </TooltipTrigger>
            <TooltipContent>
                <p>Logout</p>
            </TooltipContent>
        </Tooltip>
    );
}