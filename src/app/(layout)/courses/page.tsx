import React from "react";
import PageContainer from "~/app/_components/PageContainer";
import VideoPreview from "./_components/VideoPreview";
import CoursePreview from "./_components/CoursePreview";
import useAuthenticationScope from "~/hooks/useAuthenticationScope";
import { Button } from "~/components/ui/button";
import Link from "next/link";
import getPublishedCourses from "~/server/db/queries/courses/getPublishedCourses";
import getCourses from "~/server/db/queries/courses/getCourses";

interface LearnProps {}

async function Learn(props: LearnProps) {
  const hasPostPermission = await useAuthenticationScope("admin.course.post");
  const hasViewUnpublishedPermission = await useAuthenticationScope(
    "admin.course.view.all",
  );
  const courses = await (hasViewUnpublishedPermission
    ? getCourses({ page: 0 })
    : getPublishedCourses({ page: 0 }));

  return (
    <PageContainer>
      <h1 className="text-xl font-bold">Courses</h1>
      {hasPostPermission && (
        <Link href="/courses/post">
          <Button variant="outline">Create New Course</Button>
        </Link>
      )}
      {courses.map(
        ({ description, id, published, skills, youtudeId, title }, i) => (
          <CoursePreview
            courseDescription={description}
            published={published}
            courseName={title}
            id={id}
            thumbnailSource={youtudeId}
            skills={skills}
            key={i}
          />
        ),
      )}
    </PageContainer>
  );
}

export default Learn;
