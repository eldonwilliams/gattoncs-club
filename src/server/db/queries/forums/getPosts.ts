import { count, desc, eq, getTableColumns, sql } from "drizzle-orm";
import { db } from "../..";
import { comment } from "../../schema/comment";
import { postHeart } from "../../schema/postHeart";
import { post } from "../../schema/post";
import { user } from "../../schema/user";

const postsQuery = db
  .select({
    ...getTableColumns(post),
    comments: count(comment),
    hearts: count(postHeart),
    authorUsername: user.username,
  })
  .from(post)
  .leftJoin(comment, eq(post.id, comment.postId))
  .leftJoin(postHeart, eq(post.id, postHeart.postId))
  .leftJoin(user, eq(post.authorId, user.id))
  .groupBy(post.id, user.username)
  .orderBy(desc(post.createdAt))
  .limit(sql.placeholder("limit"))
  .offset(sql.placeholder("offset"))
  .prepare("posts_query_latest");

export default async function getPosts(page: number = 0) {
  return await postsQuery.execute({ limit: 10, offset: page * 10 });
}
