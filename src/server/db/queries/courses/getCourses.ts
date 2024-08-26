import { db } from "../..";
import { course, CourseType } from "../../schema/course";
import { PageParameters } from "../shared";

export default function getCourses({
  page = 0,
}: PageParameters): Promise<CourseType[]> {
  return db
    .select()
    .from(course)
    .limit(10)
    .offset(page * 10);
}
