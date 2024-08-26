"use client";

import { randomBytes } from "crypto";
import { Plus } from "lucide-react";
import { useRouter } from "next/navigation";
import { Button } from "~/components/ui/button";
import { api } from "~/trpc/react";

export default function PostTest() {
    const post = api.forum.createPost.useMutation();
    const router = useRouter();

    return <Button size="icon" variant="outline" className="rounded-full" onClick={() => {
        post.mutate({
            content: randomBytes(64).toString("hex"),
        }, {
            onSuccess: () => router.refresh(),
        });
    }}>
        <Plus />
    </Button>
}