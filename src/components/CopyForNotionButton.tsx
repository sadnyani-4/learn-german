import { useEffect, useState } from 'react';
import { copyToClipboard } from '../utils/notionExport';
import { playClick } from '../utils/sounds';

type Props = {
  getText: () => string;
  label?: string;
  className?: string;
  small?: boolean;
  title?: string;
};

export default function CopyForNotionButton({ getText, label = 'COPY FOR NOTION', className = '', small = true, title = 'Copy clean Markdown for Notion' }: Props) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const t = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(t);
  }, [copied]);

  const onCopy = async () => {
    playClick();
    const ok = await copyToClipboard(getText());
    if (ok) setCopied(true);
  };

  return (
    <button
      type="button"
      className={`pill-btn ${small ? 'btn-sm' : ''} ${className}`.trim()}
      onClick={onCopy}
      title={title}
      style={copied ? { background: 'var(--accent-yellow)', color: '#0C4731' } : undefined}
    >
      {copied ? 'COPIED ✓' : label}
    </button>
  );
}
