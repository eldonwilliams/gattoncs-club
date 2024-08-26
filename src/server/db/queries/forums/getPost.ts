import "server-only";
import { post, type PostType } from "../../schema/post";
import { db } from "../..";
import { eq } from "drizzle-orm";

export default async function getPost(
  postId: string,
): Promise<PostType | undefined> {
  return await db.query.post.findFirst({
    where: eq(post.id, postId),
  });
}
