"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Edit, Eye, Send } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "~/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Textarea } from "~/components/ui/textarea";
import PostMarkdown from "./PostMarkdown";

const postSchema = z.object({
  content: z
    .string()
    .min(20, "Posts must be 20 characters.")
    .max(3000, "Posts must be less than 3000 characters."),
});

export default function Poster() {
  const form = useForm<z.infer<typeof postSchema>>({
    values: {
      content: "",
    },
    resolver: zodResolver(postSchema),
  });

  const [previewing, setPreviewing] = useState<boolean>(false);

  function handleSubmit(data: z.infer<typeof postSchema>) {
    console.log(data)
  }

  return (
    <div>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(handleSubmit)}
          className="flex flex-col gap-2"
        >
          <FormField
            control={form.control}
            name="content"
            render={({ field }) => (
              <FormItem
                className={previewing ? "hidden" : ""}
              >
                <FormLabel>Create Post</FormLabel>
                <FormControl>
                  <Textarea
                    {...field}
                    className=""
                    placeholder="What's on your mind?"
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          {previewing && (
            <div className="max-h-[75vh] overflow-y-scroll rounded-md border p-4">
              <PostMarkdown
                content={`> Previewing Post\n\n${form.getValues().content}`}
              />
            </div>
          )}
          <div className="flex flex-row gap-2">
            <Button
              className="h-10 w-10  rounded-full bg-blue-400 p-2 hover:bg-blue-300 dark:bg-blue-500 dark:hover:bg-blue-600 sm:w-max sm:rounded-md sm:px-4 sm:py-2"
              type="submit"
            >
              <span className="hidden sm:inline">Post</span>{" "}
              <Send className="h-5 w-5 sm:ml-2 sm:h-4 sm:w-4" />
            </Button>
            <Button
              className="h-10 w-10  rounded-full bg-blue-400 p-2 hover:bg-blue-300 dark:bg-blue-500 dark:hover:bg-blue-600 sm:w-max sm:rounded-md sm:px-4 sm:py-2"
              onClick={() => setPreviewing(!previewing)}
              type="button"
            >
              <span className="hidden sm:inline">
                {previewing ? "Edit" : "Preview"}
              </span>
              {previewing ? (
                <Edit className="h-5 w-5 sm:ml-2 sm:h-4 sm:w-4" />
              ) : (
                <Eye className="h-5 w-5 sm:ml-2 sm:h-4 sm:w-4" />
              )}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
