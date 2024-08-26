import cryptoRandomString from "crypto-random-string";
import { type InferSelectModel, relations } from "drizzle-orm";
import { varchar, timestamp } from "drizzle-orm/pg-core";
import { createTable } from "../schema";
import { post } from "./post";
import { user } from "./user";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { string } from "zod";

export const comment = createTable("comments", {
  id: varchar("id")
    .unique()
    .primaryKey()
    .$defaultFn(() => cryptoRandomString({ length: 12, type: "hex" })),
  content: varchar("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  authorId: varchar("author_id").notNull(),
  postId: varchar("post_id").notNull(),
});

export type CommentType = InferSelectModel<typeof comment>;
export const commentsRelations = relations(comment, ({ one }) => ({
  author: one(user, {
    fields: [comment.authorId],
    references: [user.id],
  }),
  post: one(post, {
    fields: [comment.postId],
    references: [post.id],
  }),
}));

export const selectCommentSchema = createSelectSchema(comment);
export const insertCommentSchema = createInsertSchema(comment, {
  content: string()
    .min(10, "Comments must be 10 characters")
    .max(500, "Comments cannot be longer than 500 characters."),
});
