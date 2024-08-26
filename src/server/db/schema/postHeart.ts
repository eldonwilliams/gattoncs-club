import { serial, varchar } from "drizzle-orm/pg-core";
import { createTable } from "../schema";
import { relations } from "drizzle-orm";
import { post } from "./post";
import { user } from "./user";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

export const postHeart = createTable("postHearts", {
  id: serial("id").primaryKey(),
  postId: varchar("post_id").notNull(),
  userId: varchar("user_id").notNull(),
});

export const postHeartRelation = relations(postHeart, ({ one }) => ({
  post: one(post, {
    fields: [postHeart.postId],
    references: [post.id],
  }),
  user: one(user, {
    fields: [postHeart.userId],
    references: [user.id],
  }),
}));

export const selectPostHeartSchema = createSelectSchema(postHeart);
export const insertPostHeartSchema = createInsertSchema(postHeart);
