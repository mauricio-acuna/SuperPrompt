declare module '*.mdx' {
  import { MDXProps } from 'mdx/types';
  export default function MDXContent(props: MDXProps): JSX.Element;
  export const frontMatter: Record<string, any>;
}

declare module '@mdx-js/react' {
  import { ComponentType, ReactNode } from 'react';

  type MDXComponents = {
    [key: string]: ComponentType<any>;
  };

  interface MDXProviderProps {
    children: ReactNode;
    components?: MDXComponents;
  }

  export function MDXProvider(props: MDXProviderProps): JSX.Element;
  export function useMDXComponents(components?: MDXComponents): MDXComponents;
}
