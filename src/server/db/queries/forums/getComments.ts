import { eq, sql } from "drizzle-orm";
import { db } from "../..";
import { comment, type CommentType } from "../../schema/comment";

const query = db.query.comment
  .findMany({
    where: eq(comment.postId, sql.placeholder("post")),
  })
  .prepare("comments-of-post");

export default async function getComments(
  post: string,
): Promise<CommentType[]> {
  return await query.execute({ post });
}
