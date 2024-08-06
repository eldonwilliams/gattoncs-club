import "server-only";

import countPostHearts from "~/server/db/queries/forums/countPostHearts";
import getComments from "~/server/db/queries/forums/getComments";
import getPost from "~/server/db/queries/forums/getPost";
import { commentSchema, postSchema } from "~/server/db/schema";

export default async function usePostDetail(id: string): Promise<{
  post: postSchema | undefined;
  comments: commentSchema[];
  commentCount: number;
  likeCount: number;
}> {
  const comments = await getComments(id);

  return {
    post: await getPost(id),
    likeCount: await countPostHearts(id),
    commentCount: comments.length,
    comments,
  };
}
