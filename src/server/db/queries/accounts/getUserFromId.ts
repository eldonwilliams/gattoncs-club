import "server-only";

import { eq } from "drizzle-orm";
import { db } from "../..";
import { user } from "../../schema/user";

export default async function getUserFromId(id: string) {
  return await db.query.user.findFirst({ where: eq(user.id, id) });
}
