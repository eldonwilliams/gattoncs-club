import { eq } from "drizzle-orm";
import { db } from "../..";
import { verificationChallenge } from "../../schema/verificationChallenge";
import { user, type UserType } from "../../schema/user";

export default async function checkVerificationChallenge(
  token: string,
  answer: string,
): Promise<boolean> {
  const challenge = await db.query.verificationChallenge.findFirst({
    where: eq(verificationChallenge.token, token),
  });

  if (challenge === undefined) {
    return false;
  }

  const result = challenge.answer === answer;

  if (result) {
    await db.transaction(async (tx) => {
      await tx.insert(user).values({
        ...(challenge.userdata as UserType),
      });
      await tx
        .delete(verificationChallenge)
        .where(eq(verificationChallenge.token, token));
    });
  }

  return result;
}
