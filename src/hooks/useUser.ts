import "server-only";

import { cookies } from "next/headers";
import getUserFromSession from "~/server/db/queries/accounts/getUserFromSession";
import { type UserType } from "~/server/db/schema/user";

export interface UseUserData {
  user: UserType | undefined;
  authenticated: boolean;
}

export default async function useUser(): Promise<UseUserData> {
  const sessionCookie = cookies().get("session");
  if (sessionCookie === undefined) {
    return {
      user: undefined,
      authenticated: false,
    };
  }

  const userSessionToken = sessionCookie.value;

  const user = await getUserFromSession(userSessionToken);

  if (user === undefined) {
    return {
      user,
      authenticated: false,
    };
  }

  return {
    user,
    authenticated: true,
  };
}
