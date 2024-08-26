import { eq } from "drizzle-orm";
import { db } from "../..";
import { user } from "../../schema/user";
import { hasScope } from "../../scope";

export default async function userHasAuthenticationScope(
  user: string,
  scope: string,
): Promise<boolean> {
  let scopes = await db
    .select({ scopes: user.scopes })
    .from(user)
    .where(eq(user.id, user));
  if (scopes.length === 0 && scopes[0]?.scopes === null) return false;

  return hasScope(scopes[0]!.scopes!, scope);
}
