import "server-only";

import { cookies } from "next/headers";
import { z } from "zod";
import getUserFromSession from "~/server/db/queries/getUserFromSession";
import { userSchema } from "~/server/db/schema";

export interface UseUserData {
    user: z.infer<typeof userSchema> | undefined,
    authenticated: boolean,
}

export default async function useUser(): Promise<UseUserData> {
    const sessionCookie = cookies().get("session");
    if (sessionCookie === undefined) {
        return {
            user: undefined,
            authenticated: false,
        };
    }

    const userSessionToken = sessionCookie!.value;

    const user = await getUserFromSession(userSessionToken);

    return {
        user,
        authenticated: true,
    };
}