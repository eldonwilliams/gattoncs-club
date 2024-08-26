import { redirect } from "next/navigation";
import Post from "../../_component/Post";
import getPost from "~/server/db/queries/forums/getPost";
import getComments from "~/server/db/queries/forums/getComments";
import countPostHearts from "~/server/db/queries/forums/countPostHearts";
import getUserFromId from "~/server/db/queries/accounts/getUserFromId";
import Back from "./_components/Back";
import CommentPost from "./_components/CommentPost";
import PageContainer from "~/app/_components/PageContainer";

export default async function PostView({
  params,
}: {
  params: {
    postid?: string;
  };
}) {
  const post = await getPost(params.postid!);
  const comments = await getComments(params.postid!);
  const hearts = await countPostHearts(params.postid!);

  if (post === undefined) {
    redirect("/forum");
  }

  const author = await getUserFromId(post.authorId);

  return (
    <PageContainer>
      <Back />
      <Post
        content={post.content}
        author={author?.username}
        commentCount={comments.length}
        date={post.createdAt}
        heartCount={hearts}
        postId={post.id}
      />
      <div className="flex flex-row">
        <div className="-mt-2 mb-4 ml-2 w-4 rounded-bl-md border-b border-l" />
        <div className="flex w-full flex-col gap-2">
          <CommentPost />
          {comments.map(async (comment) => (
            <Post
              key={comment.id}
              content={comment.content}
              author={(await getUserFromId(comment.authorId))?.username}
              date={comment.createdAt}
              postId={comment.id}
              commentCount={false}
              heartCount={false}
            />
          ))}
        </div>
      </div>
    </PageContainer>
  );
}
