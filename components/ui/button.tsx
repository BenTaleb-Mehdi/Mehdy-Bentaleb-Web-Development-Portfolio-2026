import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const variants = cva("inline-flex items-center justify-center rounded-md text-sm font-medium h-10 px-5 transition hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-primary cursor-pointer", {
  variants: { variant: { default: "bg-primary text-primary-foreground", outline: "border border-border bg-card" } },
  defaultVariants: { variant: "default" },
});

export function Button({ className, variant, asChild, ...props }: React.ComponentProps<"button"> & VariantProps<typeof variants> & { asChild?: boolean }) {
  const C = asChild ? Slot : "button";
  return <C className={cn(variants({ variant }), className)} {...props} />;
}
