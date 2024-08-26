import "server-only";
import userHasAuthenticationScope from "~/server/db/queries/accounts/userHasAuthenticationScope";
import useUser from "./useUser";

export default async function useAuthenticationScope(scope: string): Promise<boolean> {
  const { user } = await useUser();

  if (!user) return false;

  return userHasAuthenticationScope(user.id, scope);
}