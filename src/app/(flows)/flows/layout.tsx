import { type ReactNode, Suspense } from "react";

import "./flows.css";

export default function FlowsLayout({ children }: { children: ReactNode }) {
  return <Suspense>{children}</Suspense>;
}
