'use client';

import { Check, Copy } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { RepoMap } from './repo-map';

const installCmd = 'npm i -g @repoatlasdev/cli';

export function Hero() {
  const [copied, setCopied] = useState(false);

  const copyCommand = async () => {
    await navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="mx-auto grid max-w-[1400px] items-center gap-10 px-4 py-10 sm:px-8 lg:min-h-[calc(100dvh-72px)] lg:grid-cols-[5fr_7fr] lg:gap-16">
      <div>
        <h1 className="text-4xl font-bold leading-[1.04] tracking-[-0.035em] sm:text-5xl xl:text-6xl">
          Turn any repository into a clear map
        </h1>
        <p className="mt-6 max-w-[42ch] text-lg leading-relaxed text-muted-foreground">
          Tree diagrams, Markdown docs, Mermaid charts and short AI context, made from your folders with one command.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/playground"
            className="inline-flex min-h-[52px] items-center rounded-2xl bg-primary px-7 font-semibold text-primary-foreground transition-opacity hover:opacity-90 active:translate-y-px"
          >
            Open playground
          </Link>
          <button
            type="button"
            onClick={copyCommand}
            className="inline-flex min-h-[52px] items-center gap-3 rounded-2xl border-2 border-foreground/25 px-5 font-mono text-sm transition-colors hover:border-primary active:translate-y-px"
          >
            {installCmd}
            {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
            <span className="sr-only" aria-live="polite">{copied ? 'Copied' : 'Copy install command'}</span>
          </button>
        </div>
      </div>
      <RepoMap />
    </section>
  );
}
