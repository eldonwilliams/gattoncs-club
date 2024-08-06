import { eq, sql } from "drizzle-orm";
import { db } from "../..";
import { comments, commentSchema } from "../../schema";

const query = db.query.comments
  .findMany({
    where: eq(comments.postId, sql.placeholder("post")),
  })
  .prepare("comments-of-post");

export default async function getComments(
  post: string,
): Promise<commentSchema[]> {
  return await query.execute({ post });
}
