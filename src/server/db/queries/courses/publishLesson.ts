import { eq } from "drizzle-orm";
import { db } from "../..";
import { lesson } from "../../schema/lesson";

export default function publishLesson(id: string): void {
  db.update(lesson)
    .set({ published: true })
    .where(eq(lesson.id, id))
    .catch((e) => console.log(e));
}
