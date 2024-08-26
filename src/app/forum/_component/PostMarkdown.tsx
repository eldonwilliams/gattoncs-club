import React from "react";
import Markdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import remarkGfm from "remark-gfm";
import remarkToc from "remark-toc";

interface PostMarkdownProps {
    content?: string;
}

function PostMarkdown({ content, }: PostMarkdownProps) {
  return (
    <Markdown
      className="markdown-body pb-2"
      remarkPlugins={[remarkToc, remarkGfm]}
      rehypePlugins={[rehypeHighlight]}
    >
      {content}
    </Markdown>
  );
}

export default PostMarkdown;
