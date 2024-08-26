import { type ReactNode } from "react";

export default function SplitPage({
  children,
  row = true,
}: {
  children: ReactNode;
  row?: boolean;
}) {
  return (
    <div
      className={`flex h-full w-full ${row ? "flex-row" : "flex-col"} items-center justify-center gap-0`}
    >
      {children}
    </div>
  );
}
