import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2.5 whitespace-nowrap rounded-full font-bold tracking-tight transition-all duration-150 border-[1.5px] border-[#3E0B0D] shadow-[3px_3px_0_#3E0B0D] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#EB9326] focus-visible:ring-offset-2 focus-visible:ring-offset-[#DBCC95] hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#3E0B0D] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none disabled:pointer-events-none disabled:opacity-50 select-none",
  {
    variants: {
      variant: {
        primary:
          "bg-[#6E0F12] text-[#F4ECCB] hover:bg-[#D12225]",
        brand:
          "bg-[#D12225] text-[#F4ECCB] hover:bg-[#6E0F12]",
        amber:
          "bg-[#EB9326] text-[#3E0B0D] hover:bg-[#E08B22]",
        secondary:
          "bg-[#F4ECCB] text-[#3E0B0D] hover:bg-[#E8DCB0]",
        cream:
          "bg-[#E8DCB0] text-[#3E0B0D] hover:bg-[#F4ECCB]",
        inverted:
          "bg-[#F4ECCB] text-[#D12225] hover:bg-[#E8DCB0]",
      },
      size: {
        default: "min-h-[46px] px-5 py-2 text-sm sm:text-base",
        sm: "h-9 min-[380px]:h-10 px-3.5 py-1 text-xs sm:text-sm",
        lg: "min-h-[48px] sm:min-h-[52px] px-6 py-2.5 text-sm sm:text-base",
        full: "w-full min-h-[48px] px-5 py-2.5 text-sm sm:text-base",
      },
    },
    defaultVariants: {
      variant: "brand",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
