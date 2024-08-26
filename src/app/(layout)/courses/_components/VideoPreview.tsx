import Image from "next/image";
import Link from "next/link";
import React from "react";
import { Button } from "~/components/ui/button";
import iso8601Duration from "iso8601-duration";

interface VideoPreviewProps {
  videoId: string;
  videoName: string;
  videoDescription: string;
  id: string;
}

async function VideoPreview({
  videoId,
  id,
  videoName,
  videoDescription,
}: VideoPreviewProps) {
  const contentDetailsFetch = await fetch(
    `https://youtube.googleapis.com/youtube/v3/videos?part=contentDetails&id=${videoId}&key=${process.env.GAPI_KEY}`,
  );
  const contentDetails = (await contentDetailsFetch.json()) as {
    items: { contentDetails?: { duration?: string }[] };
  };

  let videoTime;

  if (contentDetails?.items?.contentDetails?.length ?? 0 <= 0) {
    videoTime = 0;
  } else {
    const parsedDuration = iso8601Duration.parse(
      (contentDetails?.items?.contentDetails ?? [])[0]?.duration ?? "",
    );
    videoTime = iso8601Duration.toSeconds(parsedDuration);
  }

  return (
    <div className="flex flex-row justify-between rounded-md border pl-2">
      <div className="flex w-full flex-col py-2">
        <h1 className="font-bold">{videoName}</h1>
        <p className="text-gray-400">{videoDescription}</p>
        <div className="m-auto" />
        <div className="flex flex-row items-end justify-between pr-2">
          <p className="h-min w-min rounded-md bg-black px-2 py-1 font-mono text-sm text-white dark:bg-white dark:text-black">
            {videoTime > 60
              ? `${Math.floor(videoTime / 60)}:${videoTime % 60}`
              : videoTime}
          </p>
          <Button variant="outline">
            <Link href={`/learn/${id}/`}>Start</Link>
          </Button>
        </div>
      </div>
      <Image
        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
        alt="Video Thumbnail"
        width="200"
        height="150"
        className="aspect-video min-w-[40%] rounded-md object-cover"
      />
    </div>
  );
}

export default VideoPreview;
