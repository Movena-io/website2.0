import { type ComponentProps, type ElementType, type ReactNode } from "react";
import { Link } from "./router";

import { cx } from "@/lib/cx";

export { cx };

type HeadingProps = {
  as?: "h1" | "h2" | "h3" | "h4";
  size?: "display" | "xl" | "lg" | "md";
  className?: string;
  children: ReactNode;
};

export function Heading({ as = "h2", size = "lg", className, children }: HeadingProps) {
  const Tag = as;
  return <Tag className={cx("heading", `heading-${size}`, className)}>{children}</Tag>;
}

export function Eyebrow(_: { children: ReactNode; className?: string }) {
  return null;
}

export function Lead({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cx("lead", className)}>{children}</p>;
}

type ButtonLinkProps = {
  to: string;
  children: ReactNode;
  variant?: "primary" | "outline" | "ghost" | "light";
  size?: "default" | "small";
  className?: string;
};

export function ButtonLink({
  to,
  children,
  variant = "primary",
  size = "default",
  className,
}: ButtonLinkProps) {
  return (
    <Link
      className={cx("button", `button-${variant}`, size === "small" && "button-small", className)}
      to={to}
    >
      {children}
    </Link>
  );
}

type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "outline" | "ghost" | "light";
  size?: "default" | "small";
};

export function Button({
  children,
  className,
  variant = "primary",
  size = "default",
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      className={cx("button", `button-${variant}`, size === "small" && "button-small", className)}
      type={type}
      {...props}
    >
      {children}
    </button>
  );
}

export function IconBox({
  icon: Icon,
  tone = "blue",
}: {
  icon: ElementType;
  tone?: "blue" | "navy" | "sky" | "green";
}) {
  return (
    <span className={cx("icon-box", `icon-box-${tone}`)} aria-hidden="true">
      <Icon size={20} strokeWidth={1.6} />
    </span>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  text = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  align = "left",
}: {
  eyebrow?: string;
  title: ReactNode;
  text?: string | null;
  align?: "left" | "center";
}) {
  return (
    <div className={cx("section-intro", align === "center" && "section-intro-center")}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading>{title}</Heading>
      {text && <Lead>{text}</Lead>}
    </div>
  );
}

export function Field({
  label,
  placeholder,
  type = "text",
  required = false,
  optional = false,
}: {
  label: string;
  placeholder: string;
  type?: string;
  required?: boolean;
  optional?: boolean;
}) {
  return (
    <label className="field">
      <span>
        {label}
        {optional && <em className="field-optional"> valgfrit</em>}
      </span>
      <input name={label} type={type} placeholder={placeholder} required={required} />
    </label>
  );
}

export function SelectField({
  label,
  children,
  optional = false,
}: {
  label: string;
  children: ReactNode;
  optional?: boolean;
}) {
  return (
    <label className="field">
      <span>
        {label}
        {optional && <em className="field-optional"> valgfrit</em>}
      </span>
      <select name={label} defaultValue="">
        <option value="" disabled>
          Vælg
        </option>
        {children}
      </select>
    </label>
  );
}

export function PlaceholderMedia({ label, className }: { label: string; className?: string }) {
  return (
    <div className={cx("placeholder-media", className)}>
      <span className="placeholder-orbit" />
      <img src="/brand/movena-mark-primary.png" alt="" />
      <span>{label}</span>
    </div>
  );
}

/** Sets the browser tab title and the meta description for the current page. */
