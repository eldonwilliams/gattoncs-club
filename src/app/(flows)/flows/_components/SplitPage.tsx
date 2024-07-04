import { ReactNode } from "react";

export default function SplitPage({
    children,
    row = true,
}: {
    children: ReactNode,
    row?: boolean,
}) {
    return (
        <div className={`w-full h-full flex ${row ? 'flex-row' : 'flex-col'} items-center justify-center gap-0`}>
            {children}
        </div>
    )
}