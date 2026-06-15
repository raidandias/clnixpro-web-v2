import React, { type FC } from 'react';
import Link from 'next/link';

interface DocLinkProps {
  href: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
}

const DocLink: FC<DocLinkProps> = ({ href, target, rel, children }) => {
  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      className="font-sans text-primary-500 underline-offset-4 hover:underline"
    >
      {children}
    </Link>
  );
};

export default DocLink;
