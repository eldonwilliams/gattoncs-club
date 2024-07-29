"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Input } from "~/components/ui/input";
import { Button } from "~/components/ui/button";
import { api } from "~/trpc/react";
import { useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";

const loginFormSchema = z.object({
    email: z.string().email("Must be a valid email."),
    password: z.string(),
})

export default function LoginForm() {
    const router = useRouter();

    const login = api.account.login.useMutation();

    const form = useForm<z.infer<typeof loginFormSchema>>({
        resolver: zodResolver(loginFormSchema)
    })

    function onSubmit(values: z.infer<typeof loginFormSchema>) {
        return new Promise<void>(res => {
            login.mutate({
                email: values.email,
                password: values.password,
            }, {
                onSuccess: () => {
                    res();
                    router.push("/");
                    router.refresh();
                },
                onError: () => {
                    res();
                }
            })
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
                            <FormLabel>
                                Email
                            </FormLabel>
                            <FormControl>
                                <Input placeholder="john.doe@topper.wku.edu" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                    )}
                />
                <FormField
                    control={form.control}
                    name="password"
                    render={({ field }) => (
                        <FormItem className="pb-4">
                            <FormLabel>
                                Password
                            </FormLabel>
                            <FormControl>
                                <Input type="password" placeholder="Password123" {...field} />
                            </FormControl>
                        </FormItem>
                    )}
                />
                <Button disabled={form.formState.isSubmitting} type="submit">
                    {form.formState.isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}Submit
                </Button>
            </form>
        </Form>
    );
}