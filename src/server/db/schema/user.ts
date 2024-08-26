import cryptoRandomString from "crypto-random-string";
import { type InferSelectModel, relations } from "drizzle-orm";
import { varchar, timestamp } from "drizzle-orm/pg-core";
import { createTable } from "../schema";
import { comment } from "./comment";
import { post } from "./post";
import { session } from "./session";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";
import { z } from "zod";

export const user = createTable("users", {
  id: varchar("id")
    .unique()
    .primaryKey()
    .$defaultFn(() => cryptoRandomString({ length: 12, type: "hex" })),
  email: varchar("email").unique().notNull(),
  username: varchar("username").unique().notNull(),
  passwordHash: varchar("password_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  scopes: varchar("scopes")
    .array()
    .$default(() => ["user.*"]),
});

export type UserType = InferSelectModel<typeof user>;
export const usersRelations = relations(user, ({ many }) => ({
  comments: many(comment),
  posts: many(post),
  sessions: many(session),
}));

export const selectUserSchema = createSelectSchema(user);
export const insertUserSchema = createInsertSchema(user, {
  email: z
    .string()
    .email("Must be a valid email.")
    .endsWith("wku.edu", "Only WKU emails may register at this time."),
  username: z
    .string()
    .min(3, "")
    .max(12, "Usernames must be less than 12 characters.")
    .refine(
      (u) => /^[a-z0-9]+$/i.test(u) && !u.includes(" "),
      "Only alphanumeric characters are allowed.",
    ),
});
