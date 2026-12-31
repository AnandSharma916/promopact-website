import { Children, isValidElement, type ReactNode } from "react";
import { FaqAccordion } from "./FaqAccordion";
import { FaqSchema } from "./JsonLd";

export { FaqItem } from "./FaqAccordion";

const childrenOf = (node: ReactNode) =>
  isValidElement<{ children?: ReactNode }>(node) ? Children.toArray(node.props.children) : [];

const textOf = (node: ReactNode): string =>
  typeof node === "string" || typeof node === "number"
    ? String(node)
    : childrenOf(node).map(textOf).join("");

const clean = (node: ReactNode) => textOf(node).replace(/\s+/g, " ").trim();

/** Accordion of <FaqItem>s, each holding a question and an answer. Also lists them for search engines. */
export function FaqGroup({ children }: { children: ReactNode }) {
  const faqs = Children.toArray(children).map((item) => {
    const [question, answer] = childrenOf(item);
    return { q: clean(question), a: clean(answer) };
  });
  return (
    <>
      <FaqSchema faqs={faqs} />
      <FaqAccordion>{children}</FaqAccordion>
    </>
  );
}
