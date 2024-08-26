import cryptoRandomString from "crypto-random-string";
import { type InferSelectModel } from "drizzle-orm";
import { varchar, timestamp, boolean } from "drizzle-orm/pg-core";
import { createTable } from "../schema";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

export const course = createTable("courses", {
  id: varchar("id")
    .unique()
    .primaryKey()
    .$defaultFn(() => cryptoRandomString({ length: 12, type: "hex" })),
  title: varchar("title").notNull(),
  youtudeId: varchar("youtude_id").notNull(),
  description: varchar("description").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  published: boolean("published").default(false).notNull(),
  skills: varchar("skills").array().notNull(),
});

export type CourseType = InferSelectModel<typeof course>;

export const selectCourseSchema = createSelectSchema(course);
export const insertCourseSchema = createInsertSchema(course);
