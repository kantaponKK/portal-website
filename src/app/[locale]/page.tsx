import { redirect } from '@/i18n/navigation';

export default async function LocaleRootRedirect({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  redirect({ href: "/home", locale });
}
