import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { translations } from '../i18n/translations';
import type { Locale } from '../types/site';

interface CodeBlockProps {
  code: string;
  language: 'bash' | 'rust' | 'toml' | 'text';
  filename?: string;
  locale: Locale;
}

function highlightLine(line: string, language: CodeBlockProps['language']): React.ReactNode {
  if (language === 'bash') {
    const trimmed = line.trimStart();
    if (trimmed.startsWith('#')) {
      return <span className="text-[#706A7B]">{line}</span>;
    }
    const tokens = line.split(/(\s+)/);
    let seenCommand = false;
    return tokens.map((token, idx) => {
      if (/^\s+$/.test(token)) return token;
      if (!seenCommand) {
        seenCommand = true;
        return (
          <span key={idx} className="text-[#B69AFF]">
            {token}
          </span>
        );
      }
      if (token.startsWith('http://') || token.startsWith('https://')) {
        return (
          <span key={idx} className="text-[#9B78F5]">
            {token}
          </span>
        );
      }
      if (token.startsWith('-')) {
        return (
          <span key={idx} className="text-[#A19AAD]">
            {token}
          </span>
        );
      }
      return (
        <span key={idx} className="text-[#F4F0FA]">
          {token}
        </span>
      );
    });
  }

  if (language === 'rust') {
    const trimmed = line.trimStart();
    if (trimmed.startsWith('//')) {
      return <span className="text-[#706A7B]">{line}</span>;
    }
    const keywords = new Set([
      'fn',
      'let',
      'mut',
      'pub',
      'struct',
      'enum',
      'impl',
      'use',
      'mod',
      'match',
      'if',
      'else',
      'return',
      'const',
    ]);
    return line.split(/(\b\w+\b|"[^"]*")/).map((part, idx) => {
      if (part.startsWith('"') && part.endsWith('"')) {
        return (
          <span key={idx} className="text-[#B69AFF]">
            {part}
          </span>
        );
      }
      if (keywords.has(part)) {
        return (
          <span key={idx} className="text-[#9B78F5]">
            {part}
          </span>
        );
      }
      return (
        <span key={idx} className="text-[#F4F0FA]">
          {part}
        </span>
      );
    });
  }

  if (language === 'toml') {
    const trimmed = line.trimStart();
    if (trimmed.startsWith('#')) {
      return <span className="text-[#706A7B]">{line}</span>;
    }
    if (trimmed.startsWith('[') && trimmed.endsWith(']')) {
      return <span className="text-[#B69AFF]">{line}</span>;
    }
    const eqIdx = line.indexOf('=');
    if (eqIdx > 0) {
      return (
        <>
          <span className="text-[#9B78F5]">{line.slice(0, eqIdx)}</span>
          <span className="text-[#706A7B]">=</span>
          <span className="text-[#F4F0FA]">{line.slice(eqIdx + 1)}</span>
        </>
      );
    }
  }

  return <span className="text-[#F4F0FA]">{line}</span>;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language,
  filename,
  locale,
}) => {
  const [copied, setCopied] = useState(false);
  const t = translations[locale];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  const lines = code.split('\n');

  return (
    <div className="my-5 overflow-hidden rounded-xl border border-[#282333] bg-[#100E17]">
      <div className="flex items-center justify-between border-b border-[#282333] bg-[#171321]/70 px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs font-mono text-[#A19AAD]">
          <span>{filename ?? language}</span>
        </div>
        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex min-h-[28px] items-center gap-1.5 rounded-md border border-[#282333] bg-[#100E17] px-2.5 py-1 text-xs font-mono text-[#A19AAD] transition-colors hover:border-[#9B78F5]/50 hover:text-[#F4F0FA] cursor-pointer"
        >
          {copied ? (
            <>
              <Check className="h-3.5 w-3.5 text-[#B69AFF]" aria-hidden="true" />
              <span className="text-[#B69AFF]">{t.documentation.copiedCode}</span>
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{t.documentation.copyCode}</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto px-4 py-3.5 text-[13px] leading-relaxed font-mono">
        <code>
          {lines.map((line, idx) => (
            <div key={idx} className="whitespace-pre">
              {highlightLine(line, language)}
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
};
