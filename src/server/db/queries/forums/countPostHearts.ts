import "server-only";
import { db } from "../..";
import { count, eq, sql } from "drizzle-orm";
import { postHearts } from "../../schema";

const countHeartsQuery = db
  .select({
    count: count(),
  })
  .from(postHearts)
  .where(eq(postHearts.postId, sql.placeholder("id")))
  .prepare("count_hearts_query");

export default async function countPostHearts(post: string): Promise<number> {
    return (await countHeartsQuery.execute({ id: post }))[0]?.count ?? 0;
}
