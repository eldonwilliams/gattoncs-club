import { desc, eq } from "drizzle-orm";
import { db } from "../..";
import { posts, postSchema } from "../../schema";

export default async function getPostsByUser(user: string, limit: number = 20, page: number = 0): Promise<postSchema[]> {
    return await db.query.posts.findMany({
        where: eq(posts.authorId, user),
        offset: page * limit,
        orderBy: desc(posts.createdAt),
        limit,
    })
}