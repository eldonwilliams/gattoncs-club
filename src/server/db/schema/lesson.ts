import cryptoRandomString from "crypto-random-string";
import { type InferSelectModel, relations } from "drizzle-orm";
import { varchar, timestamp, boolean } from "drizzle-orm/pg-core";
import { createTable } from "../schema";
import { course } from "./course";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

export const lesson = createTable("lessons", {
  id: varchar("id")
    .unique()
    .primaryKey()
    .$defaultFn(() => cryptoRandomString({ length: 12, type: "hex" })),
  title: varchar("title").notNull(),
  description: varchar("description").notNull(),
  content: varchar("content"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  youtubeId: varchar("youtube_id").notNull(),
  courseId: varchar("course_id").notNull(),
  published: boolean("published").default(false).notNull(),
});

export type LessonType = InferSelectModel<typeof lesson>;

export const lessonRelation = relations(lesson, ({ one }) => ({
  course: one(course, {
    fields: [lesson.courseId],
    references: [course.id],
  }),
}));

export const selectLessonSchema = createSelectSchema(lesson);
export const insertLessonSchema = createInsertSchema(lesson);
