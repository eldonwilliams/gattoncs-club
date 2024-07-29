import { randomUUID } from "crypto";
import { db } from "..";
import { verificationChallenges } from "../schema";
import { SendSmtpEmail, TransactionalEmailsApi, TransactionalEmailsApiApiKeys, } from "@getbrevo/brevo";

const brevoApi = new TransactionalEmailsApi();
brevoApi.setApiKey(TransactionalEmailsApiApiKeys.apiKey, process.env.MAILGUN_API_KEY!);



export default async function createVerficiationChallenge(userdata: Record<string, any>): Promise<{ token: string, answer: string, } | undefined> {
    const res = await db.insert(verificationChallenges).values({
        token: randomUUID(),
        answer: "XXXXXX".split("").map(() => Math.floor(Math.random() * 10).toString()).join(""),
        userdata,
    }).returning();

    if (res.length > 0) {
        const email = new SendSmtpEmail();
        email.subject = "Gatton CS Email Verification";
        email.textContent = `Hello,

An account has been registered on https://gattoncs.club/ with this email.
Your verification code is ${res[0]?.answer}.

If you did not request this, you may safely ignore this.

Thank you,
Eldon`;
        email.sender = { "name": "Gatton CS", "email": "noreply@gattoncs.club" };
        email.to = [
          { "email": userdata.email, }
        ];
        brevoApi.sendTransacEmail(email);
    }

    return res.length > 0 ? res[0]! : undefined;
}