"use client";

import { useEffect, useState } from "react";
import { api, type RouterOutputs } from "~/trpc/react";
type Posts = RouterOutputs["forum"]["getPosts"];

export default function usePosts(page = 0): Posts {
    const [posts, setPosts] = useState<Posts>([]);
    const promise = api.forum.getPosts.useSuspenseQuery({
        page,
    });

    useEffect(() => {
        setPosts(promise[0])
    }, [promise, page]);

    return posts;
}

