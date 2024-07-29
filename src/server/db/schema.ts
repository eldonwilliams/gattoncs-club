// Example model schema from the Drizzle docs
// https://orm.drizzle.team/docs/sql-schema-declaration

import { relations } from "drizzle-orm";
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

export const userSchema = z.object({
  id: z.number().int(),
  email: z.string().email(),
  username: z.string().min(2).max(12),
  passwordHash: z.string(),
  createdAt: z.date(),
});

export const usersRelations = relations(users, ({ many }) => ({
  sessions: many(sessions),
}));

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

export const sessionSchema = z.object({
  id: z.number().int(),
  token: z.string(),
  userId: z.number().int(),
  active: z.boolean(),
});

export const sessionsRelations = relations(sessions, ({ one }) => ({
  user: one(users, { fields: [sessions.userId], references: [users.id] }),
}));
