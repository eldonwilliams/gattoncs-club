import "server-only";
import { db } from "../..";
import { count, eq, sql } from "drizzle-orm";
import { postHeart } from "../../schema/postHeart";

const countHeartsQuery = db
  .select({
    count: count(),
  })
  .from(postHeart)
  .where(eq(postHeart.postId, sql.placeholder("id")))
  .prepare("count_hearts_query");

export default async function countPostHearts(post: string): Promise<number> {
    return (await countHeartsQuery.execute({ id: post }))[0]?.count ?? 0;
}
