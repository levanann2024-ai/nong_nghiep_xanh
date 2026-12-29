import DOMPurify from 'dompurify';
import { marked } from 'marked';
import katex from 'katex';
import 'katex/dist/katex.min.css';

marked.use({
  extensions: [
    {
      name: 'blockMath',
      level: 'block',
      start(source) {
        const index = source.indexOf('$$');
        return index < 0 ? undefined : index;
      },
      tokenizer(source) {
        const match = /^\$\$[ \t]*\n?([\s\S]+?)\n?\$\$[ \t]*(?:\n|$)/.exec(source);
        if (!match) return;
        return { type: 'blockMath', raw: match[0], text: match[1].trim() };
      },
      renderer(token) {
        return katex.renderToString(token.text, {
          displayMode: true,
          throwOnError: false,
          strict: 'ignore',
        });
      },
    },
    {
      name: 'inlineMath',
      level: 'inline',
      start(source) {
        const index = source.indexOf('$');
        return index < 0 ? undefined : index;
      },
      tokenizer(source) {
        const match = /^\$(?!\$)([^$\n]+?)\$(?!\$)/.exec(source);
        if (!match) return;
        return { type: 'inlineMath', raw: match[0], text: match[1] };
      },
      renderer(token) {
        return katex.renderToString(token.text, {
          throwOnError: false,
          strict: 'ignore',
        });
      },
    },
  ],
});

export function renderMarkdownHtml(source: string): string {
  const html = marked.parse(source, { async: false });
  return DOMPurify.sanitize(html);
}
