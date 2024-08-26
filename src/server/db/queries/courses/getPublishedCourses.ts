import { eq } from "drizzle-orm";
import { db } from "../..";
import { course, type CourseType } from "../../schema/course";
import { type PageParameters } from "../shared";

export default function getPublishedCourses({
  page = 0,
}: PageParameters): Promise<CourseType[]> {
  return db
    .select()
    .from(course)
    .where(eq(course.published, true))
    .limit(10)
    .offset(page * 10);
}
