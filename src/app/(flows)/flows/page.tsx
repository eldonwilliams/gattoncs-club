import { permanentRedirect, RedirectType } from "next/navigation";

export default function FlowPage() {
    return permanentRedirect("/", RedirectType.replace);
}