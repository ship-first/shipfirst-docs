import Link from 'next/link';
import { appName, productUrl } from '@/lib/shared';

export default function HomePage() {
  return (
    <main className="flex flex-col justify-center items-center text-center flex-1 px-6 py-16">
      <h1 className="text-3xl font-bold mb-3">{appName} documentation</h1>
      <p className="text-fd-muted-foreground max-w-xl mb-8">
        Set up the SaaS boilerplate that starts with a sale: a verified waitlist, Stripe or Dodo
        Payments, email, analytics and a blog, step by step.
      </p>
      <div className="flex flex-wrap gap-3 justify-center">
        <Link
          href="/docs"
          className="rounded-lg bg-fd-primary px-5 py-2.5 font-medium text-fd-primary-foreground"
        >
          Read the docs
        </Link>
        <Link
          href="/docs/getting-started"
          className="rounded-lg border px-5 py-2.5 font-medium"
        >
          Getting started
        </Link>
        <a href={productUrl} className="rounded-lg border px-5 py-2.5 font-medium">
          {appName} website
        </a>
      </div>
    </main>
  );
}
