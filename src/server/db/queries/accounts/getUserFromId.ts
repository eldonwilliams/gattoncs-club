import "server-only";

import { eq } from "drizzle-orm";
import { db } from "../..";
import { users } from "../../schema";

export default async function getUserFromId(id: string) {
  return await db.query.users.findFirst({ where: eq(users.id, id) });
}
