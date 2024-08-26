import Image from "next/image";
import { Badge } from "~/components/ui/badge";
import CoursePreviewStart from "./CoursePreviewStart";

interface CoursePreviewProps {
  thumbnailSource: string;
  courseName: string;
  courseDescription: string;
  skills?: string[];
  published?: boolean;
  id: string;
}

function CoursePreview({
  thumbnailSource,
  courseName,
  courseDescription,
  published,
  id,
  skills,
}: CoursePreviewProps) {
  return (
    <div className="flex flex-row justify-between rounded-md border pl-2">
      <div className="flex w-full flex-col py-2">
        <h1 className="font-bold">{courseName}</h1>
        <p className="pb-2 pr-4 text-gray-400">{courseDescription}</p>
        {skills && skills.length > 0 && (
          <div className="flex flex-row flex-wrap gap-2 pr-4">
            {skills.map((skill, i) => (
              <Badge
                key={i}
                variant="outline"
              >
                {skill}
              </Badge>
            ))}
          </div>
        )}
        <div className="m-auto" />
        <div className="flex w-full flex-row items-center justify-between pt-2">
          <CoursePreviewStart id={id} />
          <p className="px-4 text-gray-400">X lessons</p>
        </div>
      </div>
      <Image
        src={`https://img.youtube.com/vi/${thumbnailSource}/hqdefault.jpg`}
        alt="Video Thumbnail"
        width="200"
        height="150"
        className="aspect-video w-full min-w-[40%] rounded-md object-cover"
      />
    </div>
  );
}

export default CoursePreview;
