import { desc, eq } from "drizzle-orm";
import { db } from "../..";
import { post, PostType } from "../../schema/post";

export default async function getPostsByUser(user: string, limit: number = 20, page: number = 0): Promise<PostType[]> {
    return await db.query.post.findMany({
        where: eq(post.authorId, user),
        offset: page * limit,
        orderBy: desc(post.createdAt),
        limit,
    })
}