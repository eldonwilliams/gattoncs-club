import { randomUUID } from "crypto";
import { db } from "../..";
import { verificationChallenge } from "../../schema/verificationChallenge";
import { ServerClient } from "postmark";

const client = new ServerClient(process.env.POSTMARK_TOKEN!);

export default async function createVerficiationChallenge(
  userdata: Record<string, unknown>,
): Promise<{ token: string; answer: string } | undefined> {
  const res = await db
    .insert(verificationChallenge)
    .values({
      token: randomUUID(),
      answer: "XXXXXX"
        .split("")
        .map(() => Math.floor(Math.random() * 10).toString())
        .join(""),
      userdata,
    })
    .returning();

  if (res.length > 0) {
    await client.sendEmailWithTemplate({
      From: "noreply@gattoncs.club",
      To: userdata.email! as unknown as string,
      TemplateAlias: "email-verification",
      TemplateModel: {
        answer: res[0]!.answer,
      },
    });
  }

  return res.length > 0 ? res[0]! : undefined;
}
