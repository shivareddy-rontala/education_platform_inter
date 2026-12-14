import { X } from "lucide-react"
import { Dialog } from "radix-ui"
import type { ComponentProps } from "react"
import { cn } from "../lib/utils"
import { Button } from "./button"

export function DialogContent({ className, children, ...props }: ComponentProps<typeof Dialog.Content>) {
  return (
    <Dialog.Portal>
      <Dialog.Overlay className="fixed inset-0 z-40 bg-black/10 backdrop-blur-sm" />
      <Dialog.Content {...props} className={cn(
        "fixed top-1/2 left-1/2 z-50 grid max-h-[90dvh] w-[calc(100%-2rem)] max-w-sm -translate-1/2 gap-4 overflow-y-auto rounded-xl bg-background p-4 text-sm shadow-lg ring-1 ring-foreground/10 outline-none",
        className,
      )}>
        {children}
        <Dialog.Close asChild>
          <Button variant="ghost" size="icon-sm" aria-label="Close" className="absolute top-2 right-2"><X /></Button>
        </Dialog.Close>
      </Dialog.Content>
    </Dialog.Portal>
  )
}

export function DialogHeader({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("flex flex-col gap-2 pr-8", className)} {...props} />
}

export function DialogFooter({ className, ...props }: ComponentProps<"div">) {
  return (
    <div className={cn("-mx-4 -mb-4 flex flex-col-reverse gap-2 border-t bg-muted/50 p-4 sm:flex-row sm:justify-end", className)}
      {...props} />
  )
}
