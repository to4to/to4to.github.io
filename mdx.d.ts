declare module "*.mdx" {
  import type { ReactElement } from "react";
  import type { MDXComponents } from "mdx/types";

  const MDXComponent: (props: { components?: MDXComponents }) => ReactElement;
  export default MDXComponent;

  // Allow named exports (e.g. `export const metadata = { ... }`)
  export const metadata: Record<string, unknown>;
}
