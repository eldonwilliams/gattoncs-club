import "server-only";
import { db } from "../..";
import { postHeart } from "../../schema/postHeart";
import getUserFromSession from "../accounts/getUserFromSession";

export default async function likePost(
  session: string,
  postId: string,
): Promise<boolean> {
  try {
    const user = await getUserFromSession(session);

    if (user === undefined) return false;

    await db.insert(postHeart).values({
      userId: user.id,
      postId,
    });

    return true;
  } catch (err) {
    return false;
  }
}
