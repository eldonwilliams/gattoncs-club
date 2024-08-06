"use client";

import { Heart, MessageSquareText, MoreHorizontal } from "lucide-react";
import { Button } from "~/components/ui/button";
import Markdown from "react-markdown";
import remarkGfm from "remark-gfm";
import remarkToc from "remark-toc";
import rehypeHighlight from "rehype-highlight";
import "./PostMarkdown.css";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "~/components/ui/tooltip";
import Link from "next/link";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "~/components/ui/dropdown-menu";
import React from "react";

export default function Post({
  content,
  author,
  date,
  postId,
  heartCount = 0,
  commentCount = 0,
}: {
  content: string;
  postId?: string;
  author?: string;
  date?: Date;
  heartCount?: number;
  commentCount?: number;
}) {
  return (
    <div className="flex flex-col rounded-md border px-4 py-2">
      <Markdown
        className="markdown-body pb-2"
        remarkPlugins={[remarkToc, remarkGfm]}
        rehypePlugins={[rehypeHighlight]}
      >
        {content}
      </Markdown>
      <div className="flex flex-row items-center justify-between">
        <span className="text-gray-400">
          {author ? `by ${author}` : ""}
          {author ? " • " : ""}
          {date ? date.toLocaleString() : ""}
        </span>
        <div className="flex flex-row items-center justify-between">
          {commentCount !== undefined && <> <span className="pr-1 text-gray-400">{commentCount}</span>
          <Tooltip>
            <TooltipTrigger asChild>
              <Link href={`/forum/post/${postId}`}>
                <Button variant="ghost" className="h-8 w-8 rounded-full p-1">
                  <MessageSquareText className="h-5 w-5 text-blue-500 dark:text-blue-300" />
                </Button>
              </Link>
            </TooltipTrigger>
            <TooltipContent>View comments</TooltipContent>
          </Tooltip></>}
          {heartCount !== undefined && (
            <>
              <span className="pl-2 pr-1 text-gray-400">{heartCount}</span>
              <Tooltip>
                <TooltipTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 rounded-full p-1">
                    <Heart className="h-5 w-5 fill-red-500 text-transparent dark:fill-red-300" />
                  </Button>
                </TooltipTrigger>
                <TooltipContent>Like Post</TooltipContent>
              </Tooltip>
            </>
          )}
          <Tooltip>
            <DropdownMenu>
              <TooltipTrigger asChild>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="h-8 w-8 rounded-full p-1">
                    <MoreHorizontal className="h-5 w-5" color="gray" />
                  </Button>
                </DropdownMenuTrigger>
              </TooltipTrigger>
              <DropdownMenuContent>
                <DropdownMenuLabel>More Options</DropdownMenuLabel>
                <DropdownMenuItem>Copy Link to Post</DropdownMenuItem>
                <DropdownMenuItem>Copy PostID</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <TooltipContent>More</TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}
