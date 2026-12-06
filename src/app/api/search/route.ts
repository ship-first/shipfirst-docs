import { source } from '@/lib/source';
import { createFromSource } from 'fumadocs-core/search/server';

// Static search: the index is built once at build time (out/api/search) and the
// browser searches it locally. The search dialog is set to `type: 'static'` in app/layout.tsx.
export const revalidate = false;
export const { staticGET: GET } = createFromSource(source);
