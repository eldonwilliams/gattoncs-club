import { NextRequest, NextResponse } from "next/server";

export async function middleware(request: NextRequest) {
    // let user = request.cookies.get('session');

    // if (user === undefined) {
    //     if (request.nextUrl.pathname.startsWith('/dashboard')) {
    //         return NextResponse.redirect(new URL('/login?i=1', request.url));
    //     }
    //     return;
    // }

    // return await getUserFromSession(user!.value).then((user) => {
    //     if (user === undefined) {
    //         return NextResponse.redirect(new URL('/logout?redir=login', request.url));
    //     }

    //     return NextResponse.next();
    // });

    if (request.nextUrl.pathname === "/flows/signup") {
        const params = new URLSearchParams(request.nextUrl.searchParams.toString())
        if (params.has("i")) return;
        params.set("i", "0");
        return NextResponse.redirect(`${request.nextUrl.origin}${request.nextUrl.pathname}?${params.toString()}`)
    }
}