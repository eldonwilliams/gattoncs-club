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

async function VideoPreview({ videoId, id, videoName, videoDescription, }: VideoPreviewProps) {
  const contentDetails = await (await fetch(`https://youtube.googleapis.com/youtube/v3/videos?part=contentDetails&id=${videoId}&key=${process.env.GAPI_KEY}`)).json();

  let videoTime;
  
  if (!contentDetails.items[0])
    videoTime = 0;
  else
    videoTime = iso8601Duration.toSeconds(iso8601Duration.parse(contentDetails.items[0].contentDetails.duration));

  return (
    <div className="flex flex-row justify-between rounded-md border pl-2">
      <div className="flex flex-col py-2 w-full">
        <h1 className="font-bold">{videoName}</h1>
        <p className="text-gray-400">{videoDescription}</p>
        <div className="m-auto" />
        <div className="flex flex-row justify-between items-end pr-2">
          <p className="text-white dark:text-black text-sm font-mono bg-black dark:bg-white rounded-md py-1 px-2 w-min h-min">{videoTime > 60 ? `${Math.floor(videoTime / 60)}:${videoTime % 60}` : videoTime}</p>
          <Button variant='outline'>
            <Link href={`/learn/${id}/`}>
              Start
            </Link>
          </Button>
        </div>
      </div>
      <Image
        src={`https://img.youtube.com/vi/${videoId}/hqdefault.jpg`}
        alt="Video Thumbnail"
        width="200"
        height="150"
        className="rounded-md object-cover aspect-video min-w-[40%]"
      />
    </div>
  );
}

export default VideoPreview;
