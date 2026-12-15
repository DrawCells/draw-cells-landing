"use client";

import type { ComponentProps } from "react";
import { useSiteDomain } from "@/hooks/use-site-domain";

type EmailLinkProps = Omit<ComponentProps<"a">, "href"> & {
  /** The part before the @, e.g. "hello". */
  mailbox: string;
};

/**
 * mailto: link to a mailbox on the domain the site is being viewed on.
 * Shows the email address itself when no children are given.
 */
export function EmailLink({ mailbox, children, ...props }: EmailLinkProps) {
  const email = `${mailbox}@${useSiteDomain()}`;
  return (
    <a {...props} href={`mailto:${email}`}>
      {children ?? email}
    </a>
  );
}
