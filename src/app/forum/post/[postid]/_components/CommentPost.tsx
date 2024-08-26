"use client";

import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormField, FormItem } from "~/components/ui/form";
import { Textarea } from "~/components/ui/textarea";
import { Button } from "~/components/ui/button";
import { Send } from "lucide-react";

interface CommentPostProps {}

const CommentPostFormSchema = z.object({
  content: z
    .string()
    .min(10, "Comments must be atleast 10 characters.")
    .max(800, "Comments cannot be over 800 characters."),
});

export default function CommentPost(props: CommentPostProps) {
  const form = useForm<z.infer<typeof CommentPostFormSchema>>({
    values: {
      content: "",
    },
    resolver: zodResolver(CommentPostFormSchema),
  });

  function handleSubmit({}: z.infer<typeof CommentPostFormSchema>) {}

  return (
    <Form {...form}>
      <form
        onSubmit={form.handleSubmit(handleSubmit)}
        className="flex flex-row content-center justify-between"
      >
        <FormField
          control={form.control}
          name="content"
          render={({ field }) => (
            <FormItem className="w-full">
              <Textarea
                className="relative resize-y ring-transparent"
                placeholder="Comment..."
                {...field}
              >
                <Button
                  size="icon"
                  className="aboslute bottom-4 right-4 self-end rounded-[50%/50%] bg-blue-400 p-2 hover:bg-blue-300 dark:bg-blue-500 dark:hover:bg-blue-600"
                  type="submit"
                >
                  <Send className="h-6 w-6" />
                </Button>
              </Textarea>
            </FormItem>
          )}
        />
      </form>
    </Form>
  );
}
