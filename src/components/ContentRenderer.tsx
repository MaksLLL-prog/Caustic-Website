import React from 'react';
import { Info } from 'lucide-react';
import type { ContentBlock, Locale } from '../types/site';
import { CodeBlock } from './CodeBlock';

interface ContentRendererProps {
  blocks: ContentBlock[];
  locale: Locale;
}

function renderInlineFormatting(text: string): React.ReactNode {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);
  return parts.map((part, idx) => {
    if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
      return (
        <code
          key={idx}
          className="rounded border border-[#282333] bg-[#171321] px-1.5 py-0.5 font-mono text-[13px] text-[#B69AFF]"
        >
          {part.slice(1, -1)}
        </code>
      );
    }
    if (part.startsWith('**') && part.endsWith('**') && part.length > 4) {
      return (
        <strong key={idx} className="font-medium text-[#F4F0FA]">
          {part.slice(2, -2)}
        </strong>
      );
    }
    return part;
  });
}

export const ContentRenderer: React.FC<ContentRendererProps> = ({
  blocks,
  locale,
}) => {
  return (
    <div className="space-y-4">
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'heading':
            return (
              <h2
                key={block.id}
                id={block.id}
                className="scroll-mt-24 pt-6 first:pt-0 text-xl font-semibold tracking-tight text-[#F4F0FA]"
              >
                {block.text[locale]}
              </h2>
            );

          case 'paragraph':
            return (
              <p
                key={index}
                className="text-[15px] leading-[1.7] text-[#A19AAD]"
              >
                {renderInlineFormatting(block.text[locale])}
              </p>
            );

          case 'list':
            return (
              <ul
                key={index}
                className="space-y-2.5 pl-5 text-[15px] leading-[1.65] text-[#A19AAD] list-disc marker:text-[#9B78F5]"
              >
                {block.items.map((item, idx) => (
                  <li key={idx}>{renderInlineFormatting(item[locale])}</li>
                ))}
              </ul>
            );

          case 'code':
            return (
              <CodeBlock
                key={index}
                code={block.code}
                language={block.language}
                filename={block.filename}
                locale={locale}
              />
            );

          case 'note':
            return (
              <div
                key={index}
                className="my-5 rounded-xl border border-[#282333] bg-[#171321]/65 p-4 sm:p-5"
              >
                <div className="flex items-start gap-3">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#B69AFF]"
                    aria-hidden="true"
                  />
                  <div className="space-y-1">
                    <p className="text-sm font-medium text-[#F4F0FA]">
                      {block.title[locale]}
                    </p>
                    <p className="text-sm leading-relaxed text-[#A19AAD]">
                      {renderInlineFormatting(block.text[locale])}
                    </p>
                  </div>
                </div>
              </div>
            );

          case 'table':
            return (
              <div
                key={index}
                className="my-5 overflow-x-auto rounded-xl border border-[#282333] bg-[#100E17]"
              >
                <table className="w-full border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#282333] bg-[#171321]/70">
                      {block.headers.map((header, hIdx) => (
                        <th
                          key={hIdx}
                          className="px-4 py-3 text-xs font-medium text-[#F4F0FA]"
                        >
                          {header[locale]}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#282333]">
                    {block.rows.map((row, rIdx) => (
                      <tr key={rIdx}>
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 align-top leading-relaxed ${
                              cIdx === 0 && block.monoFirstCol
                                ? 'font-mono text-[13px] text-[#B69AFF] whitespace-nowrap'
                                : 'text-[#A19AAD]'
                            }`}
                          >
                            {renderInlineFormatting(cell[locale])}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            );
        }
      })}
    </div>
  );
};
