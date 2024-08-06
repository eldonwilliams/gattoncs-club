import { redirect } from "next/navigation";
import Post from "../../_component/Post";
import getPost from "~/server/db/queries/forums/getPost";
import getComments from "~/server/db/queries/forums/getComments";
import countPostHearts from "~/server/db/queries/forums/countPostHearts";
import getUserFromId from "~/server/db/queries/accounts/getUserFromId";
import Back from "./_components/Back";

export default async function PostView({
  params,
}: {
  params: {
    postid?: string;
  };
}) {
  const post = await getPost(params.postid as string);
  const comments = await getComments(params.postid as string);
  const hearts = await countPostHearts(params.postid as string);

  if (post === undefined) {
    redirect("/forum");
  }

  const author = await getUserFromId(post.authorId as string);

  return (
    <div className="flex justify-center pt-4">
      <div className="flex min-h-screen w-full max-w-[750px] flex-col gap-2 px-4 sm:px-10">
        <Back />
        <Post
          content={post.content}
          author={author?.username}
          commentCount={comments.length}
          date={post.createdAt}
          heartCount={hearts}
          postId={post.id}
        />
        <div className="flex flex-col w-full pl-8">
          {comments.map(async (comment) => (
            <Post
              key={comment.id}
              content={comment.content}
              author={
                (await getUserFromId(comment.authorId as string))?.username
              }
              date={comment.createdAt}
              postId={comment.id}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
