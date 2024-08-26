"use client";

import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { Textarea } from "~/components/ui/textarea";
import { Checkbox } from "~/components/ui/checkbox";
import { Badge } from "~/components/ui/badge";
import CoursePreview from "../../_components/CoursePreview";
import { useEffect } from "react";
import Link from "next/link";

interface NewCourseFormProps {
  form?: ReturnType<typeof useForm<z.infer<typeof NewCourseFormFormSchema>>>;
}

export const NewCourseFormFormSchema = z.object({
  title: z.string(),
  description: z.string(),
  published: z.boolean(),
  skills: z.array(z.string()),
  video_id: z.string().url(),
});

function NewCourseForm({ form: formProp }: NewCourseFormProps) {
  const form =
    formProp ??
    useForm<z.infer<typeof NewCourseFormFormSchema>>({
      values: {
        title: "",
        description: "",
        published: false,
        skills: [],
        video_id: "",
      },
      resolver: zodResolver(NewCourseFormFormSchema),
    });

  function handleSubmit(form: z.infer<typeof NewCourseFormFormSchema>) {
    console.log("form", form);
  }

  return (
    <>
      <div>
        <h1 className="pb-4 text-xl font-bold">Create Course</h1>
        <div className="flex w-full flex-col items-center">
          <Form {...form}>
            <form
              className="min-w-[500px] space-y-2 px-12"
              onSubmit={form.handleSubmit(handleSubmit)}
            >
              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem {...field}>
                    <FormLabel>Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Making A Website From Scratch..." />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem {...field}>
                    <FormLabel>Description</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="description"
                        className="resize-y"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="skills"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Skills</FormLabel>
                    <FormDescription>
                      These are optional tags which describe what skills the
                      course covers.
                    </FormDescription>
                    <div className="flex flex-row flex-wrap  gap-2 rounded-md p-2">
                      {field.value.length > 0 ? (
                        field.value.map((skill, i) => (
                          <Badge
                            onClick={() => {
                              field.onChange(
                                field.value.filter((_, c) => i !== c),
                              );
                            }}
                            key={i}
                          >
                            {skill}
                          </Badge>
                        ))
                      ) : (
                        <p className="text-sm text-muted-foreground">No Tags</p>
                      )}
                    </div>
                    <FormControl>
                      <Input
                        placeholder="Hit 'enter' to add a skill."
                        onKeyDown={(e) => {
                          if (e.key === "Enter") {
                            e.preventDefault();
                            field.onChange([
                              ...field.value,
                              e.currentTarget.value,
                            ]);
                            e.currentTarget.value = "";
                          }
                        }}
                      />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="video_id"
                render={({ field }) => (
                  <FormItem {...field}>
                    <FormLabel>Video URL</FormLabel>
                    <FormDescription>
                      The link to a video which will be used for the course
                      preview.
                    </FormDescription>
                    <FormControl>
                      <Input placeholder="OYq9rpwl9Dc" />
                    </FormControl>
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="published"
                render={({ field }) => (
                  <FormItem
                    {...field}
                    className="flex flex-row items-start space-x-2 space-y-0 p-4"
                  >
                    <FormControl>
                      <Checkbox
                        checked={field.value}
                        onCheckedChange={field.onChange}
                      />
                    </FormControl>
                    <div className="space-y-1 leading-none">
                      <FormLabel>Published</FormLabel>
                      <FormDescription>
                        Will the course be published when created?
                      </FormDescription>
                    </div>
                  </FormItem>
                )}
              />
              <div className="flex flex-row justify-between">
                <Button type="submit">Create Post</Button>
                <Link href="/courses">
                  <Button variant="outline">Return</Button>
                </Link>
              </div>
            </form>
          </Form>
        </div>
      </div>
      <div className="hidden h-full border-l lg:block" />
      <div className="flex-col justify-center p-12 lg:flex">
        <p className="text-lg font-bold">Preview</p>
        <CoursePreview
          courseDescription={form.watch("description")}
          courseName={form.watch("title")}
          skills={form.watch("skills")}
          thumbnailSource={form.watch("video_id")}
          id="preview"
        />
      </div>
    </>
  );
}

export default NewCourseForm;
