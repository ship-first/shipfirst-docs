import { RootProvider } from 'fumadocs-ui/provider/next';
import type { Metadata } from 'next';
import './global.css';
import { Bricolage_Grotesque, JetBrains_Mono } from 'next/font/google';
import { appName, siteUrl } from '@/lib/shared';

// Same fonts as the SellFirst app
const sans = Bricolage_Grotesque({ subsets: ['latin'], variable: '--font-bricolage' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-jetbrains' });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${appName} Docs`, template: `%s | ${appName} Docs` },
  description: `Set up ${appName}: payments, email, analytics and blog, step by step.`,
};

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        {/* static: the browser downloads the prebuilt index from /api/search (no server) */}
        <RootProvider search={{ options: { type: 'static' } }}>{children}</RootProvider>
      </body>
    </html>
  );
}
