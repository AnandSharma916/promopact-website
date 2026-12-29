import { readFileSync } from "node:fs";
import { join } from "node:path";

/**
 * Inlines a stylesheet from src/styles/pages into the page.
 *
 * The pages deliberately restyle shared names (body, :root, .container, h2…),
 * so their CSS must disappear when the visitor navigates away. CSS imported the
 * usual way stays loaded across client-side navigation; an inline <style>
 * unmounts together with its page.
 */
export function PageStyle({ name }: { name: string }) {
  const css = readFileSync(join(process.cwd(), "src/styles/pages", `${name}.css`), "utf8");
  return <style dangerouslySetInnerHTML={{ __html: css }} />;
}
