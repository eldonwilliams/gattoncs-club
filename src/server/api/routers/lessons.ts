import { z } from "zod";
import { authorizedProcedure, createTRPCRouter } from "../trpc";

export const lessonsRouter = createTRPCRouter({
  postCourse: authorizedProcedure("admin.course.post")
    .input(z.object({}))
    .mutation(async () => {}),
});
