import type { ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
};

function Button({ href, children, variant = "primary" }: ButtonProps) {
  return (
    <a className={variant === "primary" ? "btn btn-primary" : "btn btn-secondary"} href={href}>
      {children}
    </a>
  );
}

export default Button;
