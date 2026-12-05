import type { CodeSnippet } from "@/lib/data/projects";

function isCommentLine(line: string) {
  return line.trimStart().startsWith("//");
}

export default function CodeBlock({ snippet }: { snippet: CodeSnippet }) {
  const lines = snippet.code.split("\n");

  return (
    <figure className="code-block overflow-hidden rounded-2xl border border-blue/30 bg-white">
      <figcaption className="flex items-center justify-between gap-4 border-b border-blue/20 bg-blue/5 px-5 py-2.5">
        <span className="text-xs font-semibold tracking-wider text-blue">
          주요 코드 구현
        </span>
        {snippet.filename && (
          <span className="truncate font-mono text-xs text-gray">
            {snippet.filename}
          </span>
        )}
      </figcaption>
      <pre className="overflow-x-auto p-5 font-mono text-xs leading-relaxed text-neutral-800 sm:text-[13px]">
        <code>
          {lines.map((line, index) => (
            <span
              key={index}
              className={`block ${isCommentLine(line) ? "text-gray" : ""}`}
            >
              {line || " "}
            </span>
          ))}
        </code>
      </pre>
    </figure>
  );
}
