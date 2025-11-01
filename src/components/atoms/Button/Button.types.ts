import type { ReactNode } from "react";

export interface ButtonProps {
  label?: string;
  onClick?: () => void;
  variant?: "primary" | "danger" | "primary-card" | "danger-card";
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  className?: string;
  disabled?: boolean;
}
