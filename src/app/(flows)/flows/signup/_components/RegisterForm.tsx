"use client";

import { zodResolver } from "@hookform/resolvers/zod"
import { Loader2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form"
import { z } from "zod"
import { Button } from "~/components/ui/button"
import { Form, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form"
import { Input } from "~/components/ui/input"
import { useToast } from "~/components/ui/use-toast";
import { api } from "~/trpc/react";

export const registerFormSchema = z.object({
    email: z.string().email("Please enter a valid email.").endsWith("wku.edu", "Registration is closed to non-WKU emails."),
    username: z.string().min(2, "Username must be at least 2 characters.").max(12, "Username may be at most 12 characters.").refine((u) => /^[a-z0-9]+$/i.test(u) && !u.includes(" "), "Only alphanumeric characters are allowed."),
    password: z.string().min(8, "Must be at least 8 characters.").refine((p) => /^[ A-Za-z0-9_@./#&+-]*$/.test(p) && !p.includes(" "), "Must only contain alphanumeric and special characters."),
    confirmPassword: z.string(),
}).superRefine(({ confirmPassword, password }, ctx) => {
    if (confirmPassword !== password) {
        ctx.addIssue({
            code: "custom",
            message: "The passwords did not match.",
            path: ['confirmPassword'],
        })
    }
})

export default function RegisterForm({
    onSuccess: successCallback,
    onFailure: failureCallback,
}: {
    onSuccess: Function,
    onFailure: Function,
}) {
    const register = api.account.register.useMutation();
    const usernameConflict = api.account.usernameConflict.useMutation();
    const emailConflict = api.account.emailConflict.useMutation();

    const form = useForm<z.infer<typeof registerFormSchema>>({
        resolver: zodResolver(registerFormSchema),
    });

    function onSubmit({ email, password, username }: z.infer<typeof registerFormSchema>) {
        return new Promise<void>(res => {
            register.mutate({
                email,
                password,
                username,
            }, {
                onSuccess: () => {
                    res();
                    successCallback();
                },
                onError: (e) => {
                    if (e.data?.code === "CONFLICT") {
                        usernameConflict.mutateAsync({
                            username,
                        }).then(({ exists, }) => {
                            if (exists) {
                                form.setError("username", {
                                    type: "custom",
                                    message: "This username already exists.",
                                });
                            }
                        })
                        emailConflict.mutateAsync({
                            email,
                        }).then(({ exists, }) => {
                            if (exists) {
                                form.setError("email", {
                                    type: "custom",
                                    message: "This email already exists.",
                                });
                            }
                        })
                    }
                    res();
                    failureCallback();
                },
            })
        });
    }

    return <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)}>
            <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                    <FormItem>
                        <FormLabel>Email</FormLabel>
                        <Input placeholder="john.doe@topper.wku.edu" {...field} />
                        <FormDescription>This is the email used to login.</FormDescription>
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
                        <Input placeholder="johndoe" {...field} />
                        <FormDescription>This is the name others will see.</FormDescription>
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
                        <Input placeholder="Password123" type="password" {...field} />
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
                        <Input type="password" {...field} />
                        <FormMessage />
                    </FormItem>
                )}
            />
            <Button disabled={form.formState.isSubmitting} type="submit">
                {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Submit
            </Button>
        </form>
    </Form>
}