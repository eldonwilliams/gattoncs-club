import { session } from "../../schema/session";
import { UserType, user } from "../../schema/user";
import { db } from "../..";
import { eq, sql } from "drizzle-orm";

const userSessionQuery = db
  .select()
  .from(user)
  .innerJoin(session, eq(session.userId, user.id))
  .where(eq(session.token, sql.placeholder("token")))
  .prepare("user_session_query");

export default async function getUserFromSession(
  token: string,
): Promise<UserType | undefined> {
  return (
    await userSessionQuery.execute({
      token,
    })
  )[0]?.users;
}
