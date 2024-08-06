import useUser from "~/hooks/useUser";
import Post from "./_component/Post";
import getPosts from "~/server/db/queries/forums/getPosts";
import PostTest from "./_component/PostTest";

export default async function Forum() {
  const posts = await getPosts(0);

  return (
    <div className="flex justify-center pt-4">
      <div className="min-h-screen w-full max-w-[750px] px-4 sm:px-10 flex flex-col gap-2">
        {posts.map(({ authorUsername, content, id, comments, createdAt, hearts }) => (
          <Post
            content={content}
            author={authorUsername ?? ""}
            key={id}
            date={createdAt}
            postId={id}
            heartCount={hearts}
            commentCount={comments}
          />
        ))}
        {posts.length === 0 && <p>There's nothing yet...</p>}
        <PostTest />
      </div>
    </div>
  );
}
