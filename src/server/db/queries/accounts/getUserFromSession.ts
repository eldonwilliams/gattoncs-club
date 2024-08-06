import { sessions, userModel, users } from "../../schema";
import { db } from "../..";
import { eq, sql } from "drizzle-orm";

const userSessionQuery = db
  .select()
  .from(users)
  .innerJoin(sessions, eq(sessions.userId, users.id))
  .where(eq(sessions.token, sql.placeholder("token")))
  .prepare("user_session_query");

export default async function getUserFromSession(
  token: string,
): Promise<userModel | undefined> {
  return (
    await userSessionQuery.execute({
      token,
    })
  )[0]?.users;
}
