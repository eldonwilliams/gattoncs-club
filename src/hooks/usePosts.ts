"use client";

import { useEffect, useState } from "react";
import { api, RouterOutputs } from "~/trpc/react";
type Posts = RouterOutputs["forum"]["getPosts"];

export default function usePosts(page: number = 0): Posts {
    const [posts, setPosts] = useState<Posts>([]);
    const promise = api.forum.getPosts.useSuspenseQuery({
        page,
    });

    useEffect(() => {
        setPosts(promise[0])
    }, [promise, page]);

    return posts;
}

