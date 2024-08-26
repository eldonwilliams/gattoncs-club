import "server-only";

import useUser from "~/hooks/useUser";
import { redirect, RedirectType } from "next/navigation";
import useAuthenticationScope from "~/hooks/useAuthenticationScope";

export default async function AuthenticatedView({
    scope,
    children,
}: {
    scope?: string,
    children?: JSX.Element,
}) {
    const { authenticated, } = await useUser();

    if (!authenticated) {
        return redirect("/flows/login", RedirectType.replace);
    }

    if (scope) {
        const hasScope = await useAuthenticationScope(scope);
        if (!hasScope) {
            return redirect("/", RedirectType.replace);
        }
    }

    return children;
}