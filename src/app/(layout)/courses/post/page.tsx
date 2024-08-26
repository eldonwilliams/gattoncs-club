import AuthenticatedView from "~/app/_components/AuthenticatedView";
import PageContainer from "~/app/_components/PageContainer";
import NewCourseForm from "./_components/NewCourseForm";

interface PostCourseProps {}

function PostCourse(props: PostCourseProps) {
  return (
    <AuthenticatedView scope="admin.course.post">
      <PageContainer className="lg:max-w-[1400px]">
        <div className="flex w-full flex-col justify-between lg:flex-row">
          <NewCourseForm />
        </div>
      </PageContainer>
    </AuthenticatedView>
  );
}

export default PostCourse;
