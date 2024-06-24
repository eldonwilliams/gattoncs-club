import { ReactNode } from "react";

export default function DualInfo({
    children,
}: { children: ReactNode }) {
    return (
        <div className="flex flex-col sm:flex-row items-center sm:items-start sm:justify-between max-w-xl w-full gap-6">
            {children}
        </div>
    )
}