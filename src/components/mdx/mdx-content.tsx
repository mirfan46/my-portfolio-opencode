interface MDXContentProps {
  code: string;
}

export function MDXContent({ code }: MDXContentProps) {
  return (
    <div
      className="prose prose-lg dark:prose-invert max-w-none
        prose-headings:font-bold prose-headings:tracking-tight
        prose-a:text-accent-primary prose-a:no-underline hover:prose-a:underline
        prose-code:rounded prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm prose-code:font-mono
        prose-pre:border prose-pre:border-border prose-pre:bg-muted prose-pre:rounded-lg
        prose-img:rounded-xl
        prose-blockquote:border-l-accent-primary prose-blockquote:text-muted-foreground
        prose-strong:text-foreground"
      dangerouslySetInnerHTML={{ __html: code }}
    />
  );
}
