import type { ReactNode } from "react";

type PrimaryButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "outline";
};

function PrimaryButton({ href, children, variant = "primary" }: PrimaryButtonProps) {
  return (
    <a href={href} className={variant === "primary" ? "btn btn-primary" : "btn btn-outline"}>
      {children}
    </a>
  );
}

export default PrimaryButton;
