import "server-only";
import { db } from "../..";
import { post } from "../../schema/post";
import getUserFromSession from "../accounts/getUserFromSession";

/**
 * Makes a post given the session token of a user and some text for the content
 *
 * Returns if the insertion was successful
 */
export default async function makePost(
  session: string,
  content: string,
): Promise<boolean> {
  try {
    const user = await getUserFromSession(session);

    if (user === undefined) return false;

    await db.insert(post).values({
      authorId: user.id,
      content,
    });

    return true;
  } catch (e) {
    return false;
  }
}
