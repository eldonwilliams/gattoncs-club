import Link from "next/link";
import { Button } from "~/components/ui/button";

export interface NavlinkProps {
    href?: string;
    onClick?: () => void;
    children: string;
}

export default function Navlink({
    children,
    href,
    onClick
}: NavlinkProps) {
    return (
        typeof href === "string" ?
            <Link href={href} className="hover:underline">
                {children}
            </Link> :
            <Button variant="link" onClick={onClick}>{children}</Button>
    )
}