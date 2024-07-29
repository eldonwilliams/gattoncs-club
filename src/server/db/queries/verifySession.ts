import { eq } from "drizzle-orm";
import { db } from "..";
import { sessions } from "../schema";

/**
 * Checks if a given token is valid
 * @param token 
 */
export default async function verifySession(token: string): Promise<boolean> {
    const foundSession = await db.query.sessions.findFirst({
        where: eq(sessions.token, token),
    });

    console.log(foundSession);

    if (!foundSession) return false;
    return foundSession.active;
}