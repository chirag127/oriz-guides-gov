// Remark plugin: turns ```mermaid fences into <Mermaid chart="..." />, which renders on the client when
// it scrolls into view (see src/components/Mermaid.astro).
import type { Code, Root, RootContent } from 'mdast';
import { visit } from 'unist-util-visit';

export function remarkMermaid() {
  return (tree: Root) => {
    visit(tree, 'code', (node: Code, index, parent) => {
      if (node.lang !== 'mermaid' || !parent || index === undefined) return;
      const element = {
        type: 'mdxJsxFlowElement',
        name: 'Mermaid',
        attributes: [{ type: 'mdxJsxAttribute', name: 'chart', value: node.value }],
        children: [],
      } as unknown as RootContent;
      parent.children[index] = element;
    });
  };
}
