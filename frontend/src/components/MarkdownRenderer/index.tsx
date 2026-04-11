import MDEditor from '@uiw/react-md-editor';
import type { MarkdownRendererProps } from './types';

export function MarkdownRenderer({ content, className }: MarkdownRendererProps) {
  const processedContent = content.replace(
    /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:watch\?v=|embed\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/g,
    (_, id) => `\n<iframe width="100%" height="315" src="https://www.youtube.com/embed/${id}" frameborder="0" allowfullscreen style="border-radius:12px;max-width:100%"></iframe>\n`
  );

  return (
    <MDEditor.Markdown
      source={processedContent}
      className={className || "post-markdown-content"}
      data-color-mode="light"
    />
  );
}
