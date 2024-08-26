"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "~/components/ui/button";
import {
  Form,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Input } from "~/components/ui/input";
import { insertUserSchema } from "~/server/db/schema/user";
import { api } from "~/trpc/react";

export const registerFormSchema = insertUserSchema
  .extend({
    confirmPassword: z.string(),
    password: z.string(),
  })
  .superRefine(({ confirmPassword, password }, ctx) => {
    if (confirmPassword !== password) {
      ctx.addIssue({
        code: "custom",
        message: "The passwords did not match.",
        path: ["confirmPassword"],
      });
    }
  });

export default function RegisterForm({
  onSuccess: successCallback,
  onFailure: failureCallback,
}: {
  onSuccess: () => void;
  onFailure: () => void;
}) {
  const register = api.account.register.useMutation();
  const usernameConflict = api.account.usernameConflict.useMutation();
  const emailConflict = api.account.emailConflict.useMutation();

  const form = useForm<z.infer<typeof registerFormSchema>>({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {},
  });

  function onSubmit({
    email,
    password,
    username,
  }: z.infer<typeof registerFormSchema>) {
    return new Promise<void>((res) => {
      register.mutate(
        {
          email,
          password,
          username,
        },
        {
          onSuccess: () => {
            res();
            successCallback();
          },
          onError: (e) => {
            if (e.data?.code === "CONFLICT") {
              usernameConflict
                .mutateAsync({
                  username,
                })
                .then(({ exists }) => {
                  if (exists) {
                    form.setError("username", {
                      type: "custom",
                      message: "This username already exists.",
                    });
                  }
                })
                .catch(console.log);
              emailConflict
                .mutateAsync({
                  email,
                })
                .then(({ exists }) => {
                  if (exists) {
                    form.setError("email", {
                      type: "custom",
                      message: "This email already exists.",
                    });
                  }
                })
                .catch(console.log);
            }
            res();
            failureCallback();
          },
        },
      );
    });
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)}>
        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <Input
                placeholder="john.doe@topper.wku.edu"
                {...field}
              />
              <FormDescription>
                This is the email used to login.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <Input
                placeholder="johndoe"
                {...field}
              />
              <FormDescription>
                This is the name others will see.
              </FormDescription>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="password"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Password</FormLabel>
              <Input
                placeholder="Password123"
                type="password"
                {...field}
              />
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="confirmPassword"
          render={({ field }) => (
            <FormItem className="pb-4">
              <FormLabel>Confirm Password</FormLabel>
              <Input
                type="password"
                {...field}
              />
              <FormMessage />
            </FormItem>
          )}
        />
        <Button
          disabled={form.formState.isSubmitting}
          type="submit"
        >
          {form.formState.isSubmitting && (
            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
          )}
          Submit
        </Button>
      </form>
    </Form>
  );
}
