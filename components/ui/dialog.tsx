"use client";
import * as D from "@radix-ui/react-dialog";
import { cn } from "@/lib/utils";

export const Dialog = D.Root, DialogTrigger = D.Trigger, DialogTitle = D.Title, DialogDescription = D.Description, DialogClose = D.Close;

export function DialogContent({ className, children, ...p }: React.ComponentProps<typeof D.Content>) {
  return (
    <D.Portal>
      <D.Overlay className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm" />
      <D.Content className={cn("pop fixed left-1/2 top-1/2 z-50 max-h-[85dvh] w-[92vw] max-w-xl -translate-x-1/2 -translate-y-1/2 overflow-y-auto rounded-2xl border border-border bg-card p-5", className)} {...p}>
        {children}
        <D.Close className="mt-5 h-10 w-full cursor-pointer rounded-md border border-border text-sm font-medium">Close</D.Close>
      </D.Content>
    </D.Portal>
  );
}
