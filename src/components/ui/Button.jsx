import { Icon } from "./Icons";

export const Button = ({
  children,
  variant = "primary",
  size = "md",
  icon,
  iconPosition = "left",
  className = "",
  ...props
}) => {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 font-semibold transition-all duration-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-offset-2";

  const variants = {
    primary:
      "bg-accent text-white hover:bg-accent-dark focus:ring-accent shadow-lg hover:shadow-xl hover:-translate-y-0.5",
    secondary:
      "bg-primary text-white hover:bg-primary-dark focus:ring-primary shadow-lg hover:shadow-xl hover:-translate-y-0.5",
    outline:
      "bg-transparent text-primary border-2 border-primary hover:bg-primary hover:text-white focus:ring-primary",
    ghost: "bg-transparent text-primary hover:bg-primary/10 focus:ring-primary",
    white:
      "bg-white text-primary hover:bg-gray-50 focus:ring-primary shadow-lg hover:shadow-xl",
  };

  const sizes = {
    sm: "px-4 py-2 text-sm",
    md: "px-6 py-3 text-base",
    lg: "px-8 py-4 text-lg",
  };

  return (
    <button
      className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {icon && iconPosition === "left" && <Icon name={icon} className="w-5 h-5" />}
      {children}
      {icon && iconPosition === "right" && <Icon name={icon} className="w-5 h-5" />}
    </button>
  );
};

export default Button;
