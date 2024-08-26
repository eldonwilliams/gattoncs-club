import React from "react";
import PageContainer from "~/app/_components/PageContainer";
import { Badge } from "~/components/ui/badge";
import VideoPreview from "../../_components/VideoPreview";
import ReturnToCourses from "../../_components/ReturnToCourses";

interface CourseProps {
  params: {
    courseid: string;
  };
}

function Course({ params: { courseid } }: CourseProps) {
  return (
    <PageContainer className="pb-2">
      <ReturnToCourses />
      <h1 className="text-xl font-bold">Lessons {courseid}</h1>
      <div className="flex flex-row flex-wrap gap-2">
        {["CSS", "JS", "HTML", "Sys Admin"].map((x, i) => (
          <Badge variant="outline" key={i}>{x}</Badge>
        ))}
      </div>
      <div className="flex flex-col gap-2">
        {new Array(20).fill(null).map((_, i) => (
          <VideoPreview
            key={i}
            id={i.toString()}
            videoDescription={`Lesson ${courseid}-${i}`}
            videoId={`https://www.youtube-nocookie.com/embed/${Math.floor(100 * Math.random())}`}
            videoName={`Lesson ${courseid}-${i}`}
          />
        ))}
      </div>
      <ReturnToCourses />
    </PageContainer>
  );
}

export default Course;
