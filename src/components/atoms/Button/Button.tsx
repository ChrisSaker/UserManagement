import React from "react";
import type { ButtonProps } from "./Button.types";

const Button: React.FC<ButtonProps> = ({
  label,
  onClick,
  variant = "primary",
  icon,
  iconPosition = "left",
  className = "",
  disabled = false,
}) => {
  let variantClass = "";

  switch (variant) {
    case "primary":
      variantClass = "btn btn-primary";
      break;
    case "danger":
      variantClass = "btn btn-danger";
      break;
    case "primary-card":
      variantClass = "btn btn-primary-card";
      break;
    case "danger-card":
      variantClass = "btn btn-danger-card";
      break;
    default:
      variantClass = "btn btn-primary";
  }

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`${variantClass} flex items-center gap-2 ${className}`}
    >
      {icon && iconPosition === "left" && <span>{icon}</span>}
      {label && <span>{label}</span>}
      {icon && iconPosition === "right" && <span>{icon}</span>}
    </button>
  );
};

export default Button;
