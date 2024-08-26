import "server-only";

import countPostHearts from "~/server/db/queries/forums/countPostHearts";
import getComments from "~/server/db/queries/forums/getComments";
import getPost from "~/server/db/queries/forums/getPost";
import { type CommentType } from "~/server/db/schema/comment";
import { type PostType } from "~/server/db/schema/post";

export default async function usePostDetail(id: string): Promise<{
  post: PostType | undefined;
  comments: CommentType[];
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
