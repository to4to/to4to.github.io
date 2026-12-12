import type { MDXComponents } from "mdx/types";
import { MdxComponents } from "./components/mdx/MdxComponents";

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    ...MdxComponents,
  };
}
