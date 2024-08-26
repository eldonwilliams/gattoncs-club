"use client";

import Link from "next/link";
import { Button } from "~/components/ui/button";
import useUserHistory from "~/hooks/useUserHistory";

interface CoursePreviewStartProps {
  id?: string;
  disabled?: boolean;
}

function CoursePreviewStart({ id, disabled = false }: CoursePreviewStartProps) {
  const { setBoolean, getBoolean } = useUserHistory();

  return getBoolean(`visited_course_${id}`) ? (
    <>
      <Link href={`/courses/course/${id}/`}>
        <Button
          disabled={disabled}
          variant="outline"
        >
          Continue
        </Button>
      </Link>
    </>
  ) : (
    <Link href={`/courses/course/${id}/`}>
      <Button
        variant="outline"
        onClick={() => setBoolean(`visited_course_${id}`, true)}
        disabled={disabled}
      >
        Start
      </Button>
    </Link>
  );
}

export default CoursePreviewStart;
