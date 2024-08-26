import { eq } from "drizzle-orm";
import { db } from "../..";
import { lesson, type LessonType } from "../../schema/lesson";
import { type PageParameters } from "../shared";

export default function getPublishedLessons({
  page = 0,
}: PageParameters): Promise<LessonType[]> {
  return db
    .select()
    .from(lesson)
    .where(eq(lesson.published, true))
    .limit(10)
    .offset(page * 10);
}
