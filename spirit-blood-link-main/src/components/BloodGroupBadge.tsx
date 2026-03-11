import { cn } from "@/lib/utils";

interface BloodGroupBadgeProps {
  group: string;
  size?: "sm" | "md" | "lg";
  className?: string;
}

const BloodGroupBadge = ({ group, size = "md", className }: BloodGroupBadgeProps) => {
  const sizes = {
    sm: "h-8 w-8 text-xs",
    md: "h-10 w-10 text-sm",
    lg: "h-14 w-14 text-lg",
  };

  return (
    <div
      className={cn(
        "flex items-center justify-center rounded-full bg-accent font-display font-bold text-accent-foreground",
        sizes[size],
        className
      )}
    >
      {group}
    </div>
  );
};

export default BloodGroupBadge;
