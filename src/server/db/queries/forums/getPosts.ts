import { count, desc, eq, getTableColumns, sql } from "drizzle-orm";
import { db } from "../..";
import { comments, postHearts, posts, users } from "../../schema";

const postsQuery = db
  .select({
    ...getTableColumns(posts),
    comments: count(comments),
    hearts: count(postHearts),
    authorUsername: users.username,
  })
  .from(posts)
  .leftJoin(comments, eq(posts.id, comments.postId))
  .leftJoin(postHearts, eq(posts.id, postHearts.postId))
  .leftJoin(users, eq(posts.authorId, users.id))
  .groupBy(posts.id, users.username)
  .orderBy(desc(posts.createdAt))
  .limit(sql.placeholder("limit"))
  .offset(sql.placeholder("offset"))
  .prepare("posts_query_latest");

export default async function getPosts(page: number = 0) {
  return await postsQuery.execute({ limit: 10, offset: page * 10 });
}
