import { eq } from "drizzle-orm";
import { db } from "../..";
import { lesson, LessonType } from "../../schema/lesson";
import { PageParameters } from "../shared";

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
