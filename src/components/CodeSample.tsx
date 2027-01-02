const K = ({ children }: { children: string }) => <span className="code-keyword">{children}</span>;
const Tag = ({ children }: { children: string }) => <span className="code-tag">{children}</span>;
const Attr = ({ children }: { children: string }) => <span className="code-attr">{children}</span>;

/** Decorative, syntax-highlighted snippet. Line breaks are explicit because JSX drops them. */
export function CodeSample() {
  return (
    <pre>
      <code>
        <K>const</K> <span className="code-func">Magic</span>
        {" = () => {\n  "}
        <K>return</K>
        {" (\n    <"}
        <Tag>div</Tag> <Attr>className</Attr>=
        <span className="code-str">{'"vision-to-reality"'}</span>
        {">\n      <"}
        <Tag>Website</Tag>
        {"\n        "}
        <Attr>speed</Attr>
        {"={"}
        <span className="code-num">100</span>
        {"}\n        "}
        <Attr>responsive</Attr>
        {"={"}
        <K>true</K>
        {"}\n      />\n    </"}
        <Tag>div</Tag>
        {">\n  );\n};"}
      </code>
    </pre>
  );
}
