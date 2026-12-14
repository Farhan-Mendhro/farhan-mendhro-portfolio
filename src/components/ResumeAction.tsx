import { useState } from 'react';
import { links } from '../data/portfolio';
import ActionLink from './ActionLink';

type Props = { className?: string };

export default function ResumeAction({ className = 'btn' }: Props) {
  const [notice, setNotice] = useState(false);

  if (links.resume) {
    return <ActionLink href={links.resume} className={className}>Resume</ActionLink>;
  }

  return (
    <span className="resume-action">
      <button type="button" className={className} aria-expanded={notice} onClick={() => setNotice((visible) => !visible)}>
        Resume
      </button>
      {notice && <span className="resume-notice" role="status">CV is being updated. Please check back soon.</span>}
    </span>
  );
}
