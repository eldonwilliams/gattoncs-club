import "server-only";
import { posts, postSchema } from "../../schema";
import { db } from "../..";
import { eq } from "drizzle-orm";

export default async function getPost(
  post: string,
): Promise<postSchema | undefined> {
  return await db.query.posts.findFirst({
    where: eq(posts.id, post),
  });
}
