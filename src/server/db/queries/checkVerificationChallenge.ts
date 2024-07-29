import { eq } from "drizzle-orm";
import { db } from "..";
import { users, userSchema, verificationChallenges } from "../schema";
import { z } from "zod";

export default async function checkVerificationChallenge(token: string, answer: string): Promise<boolean> {
    const challenge = await db.query.verificationChallenges.findFirst({
        where: eq(verificationChallenges.token, token),
    });

    if (challenge === undefined) {
        return false;
    }

    let result = challenge.answer === answer;

    if (result) {
        await db.transaction(async (tx) => {
            await tx.insert(users).values({
                ...challenge.userdata as z.infer<typeof userSchema>,
            });
            await tx.delete(verificationChallenges).where(eq(verificationChallenges.token, token));
        });
    }

    return result;
}