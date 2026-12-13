import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  href?: string;
  variant?: "primary" | "outline";
  icon?: boolean;
  className?: string;
  download?: boolean;
}

export default function Button({
  children,
  href,
  variant = "primary",
  icon = true,
  className = "",
  download = false,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-3 rounded-full !px-7 !py-4 text-sm font-semibold transition-all duration-300";
  const variants = {
    primary:
      "bg-gradient-to-r from-[#8750f7] to-[#a855f7] text-white shadow-lg shadow-[#8750f7]/20 hover:-translate-y-1 hover:shadow-[#8750f7]/40",
    outline:
      "border border-[#8750f7] text-[#8750f7] hover:bg-[#8750f7] hover:text-white",
  };

  const content = (
    <>
      {children}
      {icon && <ArrowUpRight size={18} />}
    </>
  );

  const styles = `${baseStyles} ${variants[variant]} ${className}`;

  if (href?.startsWith("http") || href?.startsWith("mailto:") || download) {
    return (
      <a href={href} download={download || undefined} className={styles}>
        {content}
      </a>
    );
  }

  return (
    <Link href={href || "#"} className={styles}>
      {content}
    </Link>
  );
}
