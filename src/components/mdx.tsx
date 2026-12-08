import defaultMdxComponents from 'fumadocs-ui/mdx';
import { Step, Steps } from 'fumadocs-ui/components/steps';
import { Accordion, Accordions } from 'fumadocs-ui/components/accordion';
import { Tab, Tabs } from 'fumadocs-ui/components/tabs';
import { ImageGrid } from './image-grid';
import type { ReactNode } from 'react';
import type { MDXComponents } from 'mdx/types';

// <Accent>word</Accent>: brand-colored text in a docs page
function Accent({ children }: { children: ReactNode }) {
  return <span className="font-semibold text-fd-primary">{children}</span>;
}

// <Red>text</Red>: red text, no background (e.g. time costs)
function Red({ children }: { children: ReactNode }) {
  return <span className="font-semibold text-red-600 dark:text-red-400">{children}</span>;
}

// <Muted>text</Muted>: faded text for asides (e.g. examples in parentheses)
function Muted({ children }: { children: ReactNode }) {
  return <span className="text-fd-muted-foreground">{children}</span>;
}

// Components every MDX page can use without importing them
export function getMDXComponents(components?: MDXComponents) {
  return {
    ...defaultMdxComponents,
    Step,
    Steps,
    Accordion,
    Accordions,
    Tab,
    Tabs,
    Accent,
    Red,
    Muted,
    ImageGrid,
    ...components,
  } satisfies MDXComponents;
}

export const useMDXComponents = getMDXComponents;

declare global {
  type MDXProvidedComponents = ReturnType<typeof getMDXComponents>;
}
