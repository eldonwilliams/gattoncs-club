import useUser from "~/hooks/useUser";
import Post from "./_component/Post";
import getPosts from "~/server/db/queries/forums/getPosts";
import PostTest from "./_component/PostTest";
import Poster from "./_component/Poster";
import PageContainer from "../_components/PageContainer";

export default async function Forum() {
  const posts = await getPosts(0);

  return (
    <PageContainer>
      <Poster />
      {posts.map(
        ({ authorUsername, content, id, comments, createdAt, hearts }) => (
          <Post
            content={content}
            author={authorUsername ?? ""}
            key={id}
            date={createdAt}
            postId={id}
            heartCount={hearts}
            commentCount={comments}
          />
        ),
      )}
      {posts.length === 0 && <p>There&apos;s nothing yet...</p>}
      <PostTest />
    </PageContainer>
  );
}
