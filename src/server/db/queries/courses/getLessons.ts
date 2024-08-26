import { db } from "../..";
import { lesson, type LessonType } from "../../schema/lesson";
import { type PageParameters } from "../shared";

export default function getLessons({
  page = 0,
}: PageParameters): Promise<LessonType[]> {
  return db
    .select()
    .from(lesson)
    .limit(10)
    .offset(page * 10);
}
