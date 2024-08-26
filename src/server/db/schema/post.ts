import cryptoRandomString from "crypto-random-string";
import { type InferSelectModel, relations } from "drizzle-orm";
import { varchar, timestamp } from "drizzle-orm/pg-core";
import { createTable } from "../schema";
import { comment } from "./comment";
import { postHeart } from "./postHeart";
import { user } from "./user";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

export const post = createTable("posts", {
  id: varchar("id")
    .unique()
    .primaryKey()
    .$defaultFn(() => cryptoRandomString({ length: 12, type: "hex" })),
  content: varchar("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  authorId: varchar("author_id").notNull(),
});

export type PostType = InferSelectModel<typeof post>;

export const postRelation = relations(post, ({ many, one }) => ({
  author: one(user, {
    fields: [post.authorId],
    references: [user.id],
  }),
  comments: many(comment),
  hearts: many(postHeart),
}));

export const selectPostSchema = createSelectSchema(post);
export const insertPostSchema = createInsertSchema(post, {
  content: z
    .string()
    .min(30, "Your post must be at least 30 characters")
    .max(3000, "Posts may not be over 3000 characters, including markup."),
});
