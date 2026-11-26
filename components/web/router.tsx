"use client";

import type { ComponentProps } from "react";
import { Link as IntlLink, usePathname } from "@/i18n/navigation";
import { cx } from "@/lib/cx";

/*
  The pages were built with React Router (`<Link to>`). This keeps that API on top of
  next-intl's locale-aware Link, which adds the /da prefix to every internal path.
*/

type LinkProps = Omit<ComponentProps<typeof IntlLink>, "href"> & { to: string };

export function Link({ to, ...props }: LinkProps) {
  return <IntlLink href={to} {...props} />;
}

/** A Link that gets the `active` class while its page is open. */
export function NavLink({ to, className, ...props }: LinkProps & { className?: string }) {
  const pathname = usePathname();
  const active = pathname === to || pathname.startsWith(`${to}/`);
  return (
    <IntlLink
      href={to}
      className={cx(className, active && "active")}
      aria-current={active ? "page" : undefined}
      {...props}
    />
  );
}
