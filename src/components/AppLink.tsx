"use client";

import type { AnchorHTMLAttributes, MouseEvent } from "react";
import { useTransitionNav } from "./TransitionProvider";

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  /** Route this link through the "scroll to work section" behavior instead of a plain navigation. */
  work?: boolean;
};

export default function AppLink({ href, work, onClick, children, ...rest }: Props) {
  const { navigate, goWork } = useTransitionNav();

  const handleClick = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e);
    if (e.defaultPrevented) return;
    if (work) {
      goWork(e);
      return;
    }
    e.preventDefault();
    navigate(href);
  };

  return (
    <a href={href} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}
