import { ReactNode } from "react";
import clsx from "clsx";

type ButtonProps = {
  children: ReactNode;
  variant?: "primary" | "secondary";
};

export default function Button({
  children,
  variant = "primary",
}: ButtonProps) {
  return (
    <button
      className={clsx(
        "rounded-full px-7 py-3.5 font-semibold transition-all duration-300",
        "inline-flex items-center justify-center",
        variant === "primary"
          ? "bg-violet-600 hover:bg-violet-500 hover:scale-105"
          : "border border-white/10 bg-white/5 backdrop-blur-xl hover:bg-white/10"
      )}
    >
      {children}
    </button>
  );
}