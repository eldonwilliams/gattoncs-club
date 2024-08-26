import { eq } from "drizzle-orm";
import { db } from "../..";
import { course } from "../../schema/course";

export default function publishCourse(id: string): void {
  db.update(course)
    .set({
      published: true,
    })
    .where(eq(course.id, id))
    .catch((e) => console.log(e));
}
