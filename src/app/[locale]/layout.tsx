import "./globals.css";
import ThemeProvider from "@mui/material/styles/ThemeProvider";
// import CustomDialog from "@/ui/components/dialog/custom-dialog";
// import SnackBarNotification from '@/ui/components/snackbar/SnackBarNotification';
import { AppRouterCacheProvider } from "@mui/material-nextjs/v13-appRouter";
import PageLayout from "@/ui/components/page-layout/page-layout";
// import theme from "@/lib/theme";
import { notFound } from "next/navigation";
import { routing } from "@/i18n/routing";
import { getMessages } from "next-intl/server";
import { NextIntlClientProvider } from "next-intl";
import { getServerSession } from "next-auth";
import { SessionProvider } from "next-auth/react";
import SessionProviderWrapper from "@/ui/components/page-layout/session";
import SnackbarProvider from "@/ui/components/common/snackbar-provider";
import CustomDialog from "@/ui/components/common/custom-dialog";
import SessionGuard from "@/ui/components/page-layout/session-guard";
import { authOptions } from "@/lib/auth/auth-options";
import { CssBaseline, GlobalStyles } from "@mui/material";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import FloatingChat from "@/ui/components/page-layout/floating-chat";
import { ThemeSwitcherProvider } from "@/ui/components/theme/theme-context";

export default async function RootLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}>) {
  // Ensure that the incoming `locale` is valid
  const { locale } = await params;
  if (!routing.locales.includes(locale as any)) {
    notFound();
  }

  const session = await getServerSession(authOptions);

  // Providing all messages to the client
  // side is the easiest way to get started
  const messages = await getMessages();

  return (
    <html lang={locale}>
      <head>
        <title>cdd-webapp-portal</title>
        <meta name="description" content="Cdd-Internal" />
        <link rel="icon" href="/icons/cdd_logo_small.png" />
      </head>
      <body>
        <AppRouterCacheProvider>
          <ThemeSwitcherProvider>
            {/* <ThemeProvider theme={theme}> */}
            <NextIntlClientProvider locale={locale} messages={messages}>
              <SessionProviderWrapper session={session}>
                <SessionGuard>
                  <div id="app-wrapper">
                    <PageLayout>
                      <CssBaseline />
                      {children}

                    </PageLayout>
                    {/* <CustomDialog /> */}
                    {/* <SnackBarNotification /> */}
                    <SnackbarProvider />
                  </div>
                  <CustomDialog />
                  <FloatingChat />
                </SessionGuard>
              </SessionProviderWrapper>
            </NextIntlClientProvider>
          </ThemeSwitcherProvider>
          {/* </ThemeProvider> */}
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
