import type { NextRequest } from "next/server";
import { handleAuthProxy } from "./app/features/auth/utils/auth-proxy";
// import {handleAuthProxy} from './app/'

export async function proxy(request: NextRequest) {
    return handleAuthProxy(request);
}

export const config = {
    matcher: ["/sign-in", "/dashboard", "/dashboard/:path*"],
};
