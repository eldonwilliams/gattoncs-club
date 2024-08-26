import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import { env } from "~/env";
import * as schema from "./schema";
import { comment } from "./schema/comment";
import { user } from "./schema/user";
import { course } from "./schema/course";
import { lesson } from "./schema/lesson";
import { post } from "./schema/post";
import { postHeart } from "./schema/postHeart";
import { session } from "./schema/session";
import { verificationChallenge } from "./schema/verificationChallenge";

/**
 * Cache the database connection in development. This avoids creating a new connection on every HMR
 * update.
 */
const globalForDb = globalThis as unknown as {
  conn: postgres.Sql | undefined;
};

const conn = globalForDb.conn ?? postgres(env.DATABASE_URL);
if (env.NODE_ENV !== "production") globalForDb.conn = conn;

export const db = drizzle(conn, {
  schema: {
    comment,
    course,
    lesson,
    post,
    postHeart,
    session,
    user,
    verificationChallenge,
    ...schema,
  },
});
