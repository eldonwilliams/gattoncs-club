import { eq } from "drizzle-orm";
import { db } from "../..";
import { user } from "../../schema/user";
import { hasScope } from "../../scope";

export default async function userHasAuthenticationScope(
  userId: string,
  scope: string,
): Promise<boolean> {
  const scopes = await db
    .select({ scopes: user.scopes })
    .from(user)
    .where(eq(user.id, userId));
  if (scopes.length === 0 && scopes[0]?.scopes === null) return false;

  return hasScope(scopes[0]!.scopes!, scope);
}
