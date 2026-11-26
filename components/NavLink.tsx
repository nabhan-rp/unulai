'use client';

import React from 'react';
import { getClientBasePath, withBasePath } from '@/lib/deploy-config';
import { useDocsApp } from './ThemeProvider';

export interface NavLinkProps extends Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> {
  href: string;
}

/**
 * Standard HTML <a> link intercepted for instant zero-RSC client navigation.
 * Preserves Ctrl/Cmd/Shift-click (new tab), external links, and basePath prefixing
 * without ever triggering Next.js RSC payload fetches.
 */
export function NavLink({ href, onClick, target, children, ...rest }: NavLinkProps) {
  const { navigate } = useDocsApp();
  const isExternal = /^(https?:|mailto:|tel:)/.test(href);
  const fullHref = isExternal ? href : withBasePath(href, getClientBasePath());

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (
      e.defaultPrevented ||
      isExternal ||
      target === '_blank' ||
      e.button !== 0 ||
      e.metaKey ||
      e.ctrlKey ||
      e.shiftKey ||
      e.altKey
    ) {
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a href={fullHref} target={target} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
