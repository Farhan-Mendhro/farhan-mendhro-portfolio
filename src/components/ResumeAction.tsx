import type { ReactNode } from 'react';

type Props = {
  className?: string;
  onOpen: () => void;
  children?: ReactNode;
};

export default function ResumeAction({ className = 'btn', onOpen, children = 'Resume' }: Props) {
  return (
    <button type="button" className={className} onClick={onOpen}>
      {children}
    </button>
  );
}
