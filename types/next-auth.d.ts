// // next-auth.d.ts

// import NextAuth from "next-auth";
// import { JWT as NextAuthJWT } from "next-auth/jwt";

// // Declare module to extend the NextAuth types
// declare module "next-auth" {
//   interface Session {
//     accessToken?: string;
//     idToken?: string;
//     user?: User;
//   }

//   interface User {
//     username?: string;
//     email?: string;
//     id?: string
//   }
// }

// declare module "next-auth/jwt" {
//   interface JWT {
//     accessToken?: string;
//     idToken?: string;
//   }
// }
import NextAuth from "next-auth";
import { JWT } from "next-auth/jwt"

declare module "next-auth/jwt" {
  interface JWT {
    idToken?: string
    accessToken?: string
    refreshToken?: string
    expiresAt?: number
    error?: string
  }
}

declare module "next-auth" {
  interface Session {
    accessToken?: string;
    error?: string;
    user?: {
      roles?: string[];
      name?: string;
      email?: string;
      username?: string;
    }
  }
}
