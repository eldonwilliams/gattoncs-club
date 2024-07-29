import { z } from "zod";
import { sessions, userSchema } from "../schema";
import { db } from "..";
import { eq } from "drizzle-orm";

export default async function getUserFromSession(token: string): Promise<z.infer<typeof userSchema> | undefined> {
    const result = await db.query.sessions.findFirst({
        where: eq(sessions.token, token),
        with: {
            user: true,
        }
    });

    if (result === undefined) return result;
    return result.user;
}