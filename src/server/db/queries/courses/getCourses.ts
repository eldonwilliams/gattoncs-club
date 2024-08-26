import { db } from "../..";
import { course, type CourseType } from "../../schema/course";
import { type PageParameters } from "../shared";

export default function getCourses({
  page = 0,
}: PageParameters): Promise<CourseType[]> {
  return db
    .select()
    .from(course)
    .limit(10)
    .offset(page * 10);
}
