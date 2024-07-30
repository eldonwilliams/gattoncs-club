// Example model schema from the Drizzle docs
// https://orm.drizzle.team/docs/sql-schema-declaration

import { relations, InferSelectModel, } from "drizzle-orm";
import {
  boolean,
  integer,
  json,
  pgTableCreator,
  serial,
  timestamp,
  varchar,
} from "drizzle-orm/pg-core";
import { string, z } from "zod";

/**
 * This is an example of how to use the multi-project schema feature of Drizzle ORM. Use the same
 * database instance for multiple projects.
 *
 * @see https://orm.drizzle.team/docs/goodies#multi-project-schema
 */
export const createTable = pgTableCreator(
  (name) =>
    `${process.env.DB_CONTAINER_NAME ?? "gattoncs-club-undefined"}_${name}`,
);

export const users = createTable("users", {
  id: serial("id").primaryKey(),
  email: varchar("email").unique().notNull(),
  username: varchar("username").unique().notNull(),
  passwordHash: varchar("password_hash").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export type userModel = InferSelectModel<typeof users>;

export const verificationChallenges = createTable("challenges", {
  id: serial("id").primaryKey(),
  token: varchar("token").notNull(),
  answer: varchar("answer").notNull(),
  userdata: json("userdata").notNull(),
});

export const sessions = createTable("sessions", {
  id: serial("id").primaryKey(),
  token: varchar("token").notNull().unique(),
  userId: integer("user_id").notNull(),
  active: boolean("active").default(true).notNull(),
});

export type sessionSchema = InferSelectModel<typeof sessions>;

export const posts = createTable("posts", {
  id: serial("id").primaryKey(),
  content: varchar("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  authorId: integer("author_id").notNull(),
});

export type postSchema = InferSelectModel<typeof posts>;

export const postHearts = createTable("postHearts", {
  id: serial("id").primaryKey(),
  postId: integer("post_id").notNull(),
  userId: integer("user_id").notNull(),
});

export const comments = createTable("comments", {
  id: serial("id").primaryKey(),
  content: varchar("content").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  authorId: integer("author_id").notNull(),
  postId: integer("post_id").notNull(),
});

export type commentSchema = InferSelectModel<typeof comments>;

export const commentsRelations = relations(comments, ({ one, }) => ({
  author: one(users, {
    fields: [comments.authorId],
    references: [users.id],
  }),
  post: one(posts, {
    fields: [comments.postId],
    references: [posts.id],
  }),
}));

export const postsRelations = relations(posts, ({ many, one, }) => ({
  author: one(users, {
    fields: [posts.authorId],
    references: [users.id],
  }),
  comments: many(comments),
  hearts: many(postHearts),
}));

export const usersRelations = relations(users, ({ many }) => ({
  comments: many(comments),
  posts: many(posts),
  sessions: many(sessions),
}));

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, { fields: [sessions.userId], references: [users.id] }),
}));
