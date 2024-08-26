import { serial, varchar, json } from "drizzle-orm/pg-core";
import { createTable } from "../schema";
import { createInsertSchema, createSelectSchema } from "drizzle-zod";


export const verificationChallenge = createTable("challenges", {
  id: serial("id").primaryKey(),
  token: varchar("token").notNull(),
  answer: varchar("answer").notNull(),
  userdata: json("userdata").notNull(),
});

export const selectVerificationChallengeSchema = createSelectSchema(verificationChallenge);
export const insertVerificationChallengeSchema = createInsertSchema(verificationChallenge);