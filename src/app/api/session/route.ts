import { cookies } from "next/headers";
import { z } from "zod";
import { adminAuth } from "@/lib/firebase/admin";
import { SESSION_COOKIE } from "@/lib/session";

const Body = z.object({ idToken: z.string().min(1) });
const MAX_SIGN_IN_AGE = 5 * 60; // seconds
const SESSION_LENGTH = 5 * 24 * 60 * 60; // seconds

function isSameOrigin(request: Request) {
    const origin = request.headers.get("origin");
    if (!origin || !URL.canParse(origin)) return false;
    return new URL(origin).host === request.headers.get("host");
}

export async function POST(request: Request) {
    if (!isSameOrigin(request)) return new Response(null, { status: 403 });

    const body = Body.safeParse(await request.json().catch(() => null));
    if (!body.success) return new Response(null, { status: 400 });

    const auth = adminAuth();
    let session: string;
    try {
        const token = await auth.verifyIdToken(body.data.idToken);
        if (Date.now() / 1000 - token.auth_time > MAX_SIGN_IN_AGE) {
            return new Response(null, { status: 401 });
        }
        session = await auth.createSessionCookie(body.data.idToken, {
            expiresIn: SESSION_LENGTH * 1000,
        });
    } catch {
        return new Response(null, { status: 401 });
    }

    (await cookies()).set(SESSION_COOKIE, session, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "lax",
        path: "/",
        maxAge: SESSION_LENGTH,
    });
    return new Response(null, { status: 204 });
}

export async function DELETE(request: Request) {
    if (!isSameOrigin(request)) return new Response(null, { status: 403 });
    (await cookies()).delete(SESSION_COOKIE);
    return new Response(null, { status: 204 });
}
