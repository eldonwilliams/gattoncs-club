import "server-only";

import useUser from "~/hooks/useUser";
import { redirect, RedirectType } from "next/navigation";
import useAuthenticationScope from "~/hooks/useAuthenticationScope";

export default async function AuthenticatedView({
  scope,
  children,
}: {
  scope?: string;
  children?: JSX.Element;
}) {
  const { authenticated } = await useUser();
  const hasScope = await useAuthenticationScope(scope ?? "");

  if (!scope) return children;

  if (!authenticated) {
    return redirect("/flows/login", RedirectType.replace);
  }

  if (scope && !hasScope) {
    return redirect("/", RedirectType.replace);
  }

  return children;
}
