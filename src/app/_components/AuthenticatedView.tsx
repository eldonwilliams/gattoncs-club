import "server-only";

import useUser from "~/hooks/useUser";
import { redirect, RedirectType } from "next/navigation";

export default async function AuthenticatedView({
    children,
}: {
    children?: JSX.Element
}) {
    const { authenticated, } = await useUser();

    if (!authenticated) {
        redirect("/flows/login", RedirectType.replace);
    }

    return children;
}