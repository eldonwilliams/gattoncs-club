import { eq } from "drizzle-orm";
import { db } from "../..";
import { session } from "../../schema/session";

/**
 * Checks if a given token is valid
 * @param token
 */
export default async function verifySession(token: string): Promise<boolean> {
  const foundSession = await db.query.session.findFirst({
    where: eq(session.token, token),
  });

  if (!foundSession) return false;
  return foundSession?.active ?? false;
}
