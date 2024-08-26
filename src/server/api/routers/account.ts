import "server-only";

import { session } from "~/server/db/schema/session";
import { user } from "~/server/db/schema/user";
import {
  createTRPCRouter,
  privateProcedure,
  publicOnlyProcedure,
  publicProcedure,
} from "../trpc";
import { z } from "zod";
import { hashSync, compareSync } from "bcrypt";
import { db } from "~/server/db";
import { TRPCError } from "@trpc/server";
import { eq } from "drizzle-orm";
import { randomUUID } from "crypto";
import { cookies } from "next/headers";
import createVerficiationChallenge from "~/server/db/queries/accounts/createVerificationChallenge";
import checkVerificationChallenge from "~/server/db/queries/accounts/checkVerificationChallenge";

export const accountRouter = createTRPCRouter({
  register: publicOnlyProcedure
    .input(
      z.object({
        username: z.string().min(2).max(12),
        email: z.string().email().endsWith("wku.edu"),
        password: z
          .string()
          .min(8)
          .refine((p) => /^[ A-Za-z0-9_@./#&+-]*$/.test(p) && !p.includes(" ")),
      }),
    )
    .mutation(async ({ ctx, input: { password, ...input } }) => {
      const conflict =
        (
          await db.query.user.findMany({
            where: eq(user.username, input.username),
          })
        ).length > 0 ||
        (await db.query.user.findMany({ where: eq(user.email, input.email) }))
          .length > 0;
      if (conflict) {
        throw new TRPCError({
          code: "CONFLICT",
        });
      }

      const challenge = await createVerficiationChallenge({
        ...input,
        passwordHash: hashSync(password, 5),
      });

      if (challenge === undefined)
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
        });

      cookies().set("ch_token", challenge.token);

      return true;
    }),
  emailConflict: publicProcedure
    .input(
      z.object({
        email: z.string().email(),
      }),
    )
    .mutation(async ({ input: { email } }) => {
      return {
        exists:
          (await db.query.user.findMany({ where: eq(user.email, email) }))
            .length > 0,
      };
    }),
  usernameConflict: publicProcedure
    .input(
      z.object({
        username: z.string().min(2).max(12),
      }),
    )
    .mutation(async ({ input: { username } }) => {
      return {
        exists:
          (
            await db.query.user.findMany({
              where: eq(user.username, username),
            })
          ).length > 0,
      };
    }),
  registrationChallenge: publicOnlyProcedure
    .input(
      z.object({
        answer: z.string().length(6),
      }),
    )
    .mutation(async ({ input: { answer } }) => {
      let token = cookies().get("ch_token");
      if (token === undefined) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "An issue occurred, try again.",
        });
      }
      const result = await checkVerificationChallenge(token.value, answer);
      if (result) {
        cookies().delete("ch_token");
        return {
          message: "Success.",
        };
      } else {
        throw new TRPCError({
          code: "UNAUTHORIZED",
          message: "The provided answer is incorrect.",
        });
      }
    }),
  login: publicOnlyProcedure
    .input(
      z.object({
        email: z.string(),
        password: z
          .string()
          .refine((p) => /^[ A-Za-z0-9_@./#&+-]*$/.test(p) && !p.includes(" ")),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      const getUser = await db.query.user.findFirst({
        where: eq(user.email, input.email),
      });

      if (getUser === undefined) {
        throw new TRPCError({
          code: "NOT_FOUND",
        });
      }

      if (!compareSync(input.password, getUser?.passwordHash!)) {
        throw new TRPCError({
          code: "UNAUTHORIZED",
        });
      }

      const res = await db
        .insert(session)
        .values({
          token: randomUUID(),
          userId: getUser.id,
        })
        .returning({
          token: session.token,
        });

      if (res.length === 0) {
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
        });
      }

      cookies().set("session", res[0]!.token);
    }),
  logout: privateProcedure.mutation(() => {
    cookies().delete("session");
  }),
});
