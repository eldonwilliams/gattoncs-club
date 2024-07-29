"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Button } from "~/components/ui/button";
import { Form, FormControl, FormDescription, FormField, FormItem, FormLabel, FormMessage } from "~/components/ui/form";
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from "~/components/ui/input-otp"
import { api } from "~/trpc/react";


const registrationChallengeSchema = z.object({
    answer: z.string().length(6, "Your challenge is 6 characters."),
});

export default function RegistrationChallenge({
    onSuccess,
    onError,
}: {
    onSuccess: any,
    onError: any,
}) {
    const submitChallenge = api.account.registrationChallenge.useMutation();

    const form = useForm<z.infer<typeof registrationChallengeSchema>>({
        resolver: zodResolver(registrationChallengeSchema),
    });

    function handleSubmit(value: z.infer<typeof registrationChallengeSchema>) {
        return new Promise<void>(res => {
            submitChallenge.mutate(value, {
                onSuccess: () => {
                    res();
                    onSuccess();
                },
                onError,
            });
        });
    }

    return (
        <Form {...form}>
            <form onSubmit={form.handleSubmit(handleSubmit)}>
                <FormField
                    control={form.control}
                    name="answer"
                    render={({ field, }) => (
                        <FormItem className="pb-4">
                            <FormLabel>
                                Email Verification
                            </FormLabel>
                            <FormControl>
                                <InputOTP maxLength={6} {...field}>
                                    <InputOTPGroup>
                                        <InputOTPSlot index={0} />
                                        <InputOTPSlot index={1} />
                                        <InputOTPSlot index={2} />
                                    </InputOTPGroup>
                                    <InputOTPSeparator />
                                    <InputOTPGroup>
                                        <InputOTPSlot index={3} />
                                        <InputOTPSlot index={4} />
                                        <InputOTPSlot index={5} />
                                    </InputOTPGroup>
                                </InputOTP>
                            </FormControl>
                            <FormDescription>
                                A 6 digit code has been emailed to you.
                            </FormDescription>
                            <FormMessage />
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