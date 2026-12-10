import { visit } from 'unist-util-visit';

// Obsidian-style image options, usable in plain .md files. Options are appended
// to the alt text, separated by "|", in any order:
//   ![alt|300](/media/x.png)            -> width 300px
//   ![alt|300x200](/media/x.png)        -> width 300px, height 200px
//   ![alt|center](/media/x.png)         -> centered (also: left, right)
//   ![alt|300|center](/media/x.png)     -> width 300px, centered
//   ![|300|center](/media/x.png)        -> same, without alt text
const SIZE_REGEX = /^(\d+)(?:x(\d+))?$/;
const ALIGN_STYLES = {
  center: 'display:block;margin-left:auto;margin-right:auto',
  left: 'display:block;margin-right:auto',
  right: 'display:block;margin-left:auto',
};

export default function imageSize() {
  return (tree) => {
    visit(tree, 'image', (node) => {
      const parts = (node.alt ?? '').split('|');
      if (parts.length < 2) return;

      // Consume options from the end; stop at the first part that is not one
      const props = {};
      let consumed = 0;
      for (let i = parts.length - 1; i >= 1; i--) {
        const option = parts[i].trim().toLowerCase();
        const size = SIZE_REGEX.exec(option);
        if (size && props.width === undefined) {
          props.width = size[1];
          if (size[2]) props.height = size[2];
        } else if (ALIGN_STYLES[option] && props.style === undefined) {
          props.style = ALIGN_STYLES[option];
        } else {
          break;
        }
        consumed++;
      }
      if (consumed === 0) return;

      node.alt = parts.slice(0, parts.length - consumed).join('|').trim();
      node.data = {
        ...(node.data ?? {}),
        hProperties: { ...(node.data?.hProperties ?? {}), ...props },
      };
    });
  };
}
