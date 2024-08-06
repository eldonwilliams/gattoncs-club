import "server-only";

import { z } from "zod";
import { createTRPCRouter, privateProcedure } from "../trpc";
import getPost from "~/server/db/queries/forums/getPost";
import { db } from "~/server/db";
import { count, desc, eq, getTableColumns } from "drizzle-orm";
import { comments, postHearts, posts, users } from "~/server/db/schema";
import getComments from "~/server/db/queries/forums/getComments";
import countPostHearts from "~/server/db/queries/forums/countPostHearts";
import getPosts from "~/server/db/queries/forums/getPosts";
import getUserFromSession from "~/server/db/queries/accounts/getUserFromSession";
import { TRPCError } from "@trpc/server";

export const forumRouter = createTRPCRouter({
  createPost: privateProcedure
    .input(
      z.object({
        content: z.string().max(2000).min(1),
      }),
    )
    .mutation(async ({ ctx, input }) => {
      if (ctx.session === null)
        throw new TRPCError({
          code: "UNAUTHORIZED",
        });

      const user = await getUserFromSession(ctx.session as string);
      if (user === undefined)
        throw new TRPCError({
          code: "UNAUTHORIZED",
        });

      const post = await db
        .insert(posts)
        .values({
          authorId: user.id,
          content: input.content,
        })
        .returning();

      if (post.length === 0)
        throw new TRPCError({
          code: "INTERNAL_SERVER_ERROR",
        });

      return { message: "Success" };
    }),
  deletePost: privateProcedure
    .input(z.object({}))
    .mutation(({ ctx, input }) => {}),
  likePost: privateProcedure
    .input(z.object({}))
    .mutation(({ ctx, input }) => {}),
  commentOnPost: privateProcedure
    .input(z.object({}))
    .mutation(({ ctx, input }) => {}),
  getPost: privateProcedure
    .input(
      z.object({
        id: z.string(),
      }),
    )
    .query(async ({ ctx, input }) => {
      return await getPost(input.id);
    }),
  getPosts: privateProcedure
    .input(
      z.object({
        page: z.number().default(0),
        recent: z.boolean().default(true),
      }),
    )
    .query(async ({ input }) => {
      return await getPosts(input.page);
    }),
  getCommentsOnPost: privateProcedure
    .input(
      z.object({
        id: z.string(),
      }),
    )
    .query(async ({ input }) => {
      return await getComments(input.id);
    }),
  getLikesOnPost: privateProcedure
    .input(
      z.object({
        id: z.string(),
      }),
    )
    .query(async ({ input }) => {
      return await countPostHearts(input.id);
    }),
});
