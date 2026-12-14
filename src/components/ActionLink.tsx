import type { ReactNode } from 'react';

// Only allow web, mail and same-site links. Anything else (for example "javascript:") is refused.
const SAFE_URL = /^(https?:\/\/|mailto:|\/)/i;

type Props = { href: string; children: ReactNode; className?: string };

/** A link that never breaks: with an empty or unsafe `href` it renders as a disabled "pending" button. */
export default function ActionLink({ href, children, className = 'btn' }: Props) {
  if (!href || !SAFE_URL.test(href)) {
    return (
      <span role="link" aria-disabled="true" title="Link not added yet" className={className}>
        {children}
      </span>
    );
  }
  const external = /^https?:\/\//i.test(href);
  return (
    <a href={href} className={className} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>
      {children}
    </a>
  );
}
