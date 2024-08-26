import { type InferSelectModel, relations } from "drizzle-orm";
import { serial, varchar, boolean } from "drizzle-orm/pg-core";
import { createTable } from "../schema";
import { user } from "./user";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";

export const session = createTable("sessions", {
  id: serial("id").primaryKey(),
  token: varchar("token").notNull().unique(),
  userId: varchar("user_id").notNull(),
  active: boolean("active").default(true).notNull(),
});

export type SessionType = InferSelectModel<typeof session>;
export const sessionsRelations = relations(session, ({ one }) => ({
  user: one(user, { fields: [session.userId], references: [user.id] }),
}));

export const selectSessionSchema = createSelectSchema(session);
export const insertSessionSchema = createInsertSchema(session);
