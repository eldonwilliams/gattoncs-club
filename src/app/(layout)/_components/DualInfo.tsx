import { type ReactNode } from "react";

export default function DualInfo({ children }: { children: ReactNode }) {
  return (
    <div className="flex w-full max-w-xl flex-col items-center gap-6 sm:flex-row sm:items-start sm:justify-between">
      {children}
    </div>
  );
}
