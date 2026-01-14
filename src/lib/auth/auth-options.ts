// filepath: c:\Work\CDD\cdd-portal-web\src\lib\auth\auth-options.ts
import { AuthOptions } from "next-auth";
import KeycloakProvider from "next-auth/providers/keycloak";

export const authOptions: AuthOptions = {
  debug: true,
  providers: [
    KeycloakProvider({
      clientId: process.env.KEYCLOAK_CLIENT_ID!,
      clientSecret: process.env.KEYCLOAK_CLIENT_SECRET!,
      issuer: process.env.KEYCLOAK_ISSUER,
    }),
  ],
  pages: {
    signIn: "/auth/signin",
    signOut: "/auth/signout",
  },
  session: {
    strategy: "jwt",
    maxAge: 60 * 60, // 60 minutes
  },
  callbacks: {
    async jwt({ token, account }) {
      if (account) {
        console.log("Account expires_at:", account.expires_at);
        token.idToken = account.id_token;
        token.accessToken = account.access_token;
        token.refreshToken = account.refresh_token;
        token.expiresAt = account.expires_at;
        return token;
      }
      if (token.expiresAt && Date.now() < token.expiresAt * 1000 - 60 * 1000) {
        return token;
      } else {
        console.log("Token expired or about to expire, refreshing...");
        try {
          const response = await fetch(
            `${process.env.KEYCLOAK_ISSUER}/protocol/openid-connect/token`,
            {
              headers: { "Content-Type": "application/x-www-form-urlencoded" },
              body: new URLSearchParams({
                client_id: process.env.KEYCLOAK_CLIENT_ID || "",
                client_secret: process.env.KEYCLOAK_CLIENT_SECRET || "",
                grant_type: "refresh_token",
                refresh_token: token.refreshToken || "",
              }),
              method: "POST",
              cache: "no-store",
            }
          );

          const tokens = await response.json();

          if (!response.ok) {
            console.error("Failed to refresh token:", tokens);
            throw tokens;
          }

          const updatedToken = {
            ...token,
            idToken: tokens.id_token,
            accessToken: tokens.access_token,
            expiresAt: Math.floor(Date.now() / 1000 + tokens.expires_in),
            refreshToken: tokens.refresh_token ?? token.refreshToken,
          };
          return updatedToken;
        } catch (error) {
          console.error("Error refreshing access token", error);
          return { ...token, error: "RefreshAccessTokenError" };
        }
      }
    },
    async session({ session, token }) {
      session.accessToken = token.accessToken;
      session.error = token.error;
      if (session.user && token.accessToken) {
        const decoded = JSON.parse(
          Buffer.from(token.accessToken.split(".")[1], "base64").toString()
        );
        session.user.username = decoded.preferred_username;
        session.user.roles = decoded.realm_access?.roles;
      }
      return session;
    },
  },
};
