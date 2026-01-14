// filepath: c:\Work\CDD\cdd-portal-web\src\app\api\auth\[...nextauth]\route.ts
import NextAuth from "next-auth/next";
import { authOptions } from "@/lib/auth/auth-options";

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };