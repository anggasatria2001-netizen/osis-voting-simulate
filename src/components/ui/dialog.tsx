"use client";



/**
 * Compatibility layer.
 *
 * Your UI kit in this repo uses AlertDialog primitives, but some pages import
 * { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger }
 * from "@/components/ui/dialog".
 *
 * To fix build errors without rewriting pages, we map Dialog* exports to
 * AlertDialog* equivalents.
 */
import {
  AlertDialog as DialogPrimitive,
  AlertDialogContent as DialogContentPrimitive,
  AlertDialogHeader as DialogHeaderPrimitive,
  AlertDialogTitle as DialogTitlePrimitive,
  AlertDialogFooter as DialogFooterPrimitive,
  AlertDialogTrigger as DialogTriggerPrimitive,
} from "@/components/ui/alert-dialog";

export const Dialog = DialogPrimitive;
export const DialogContent = DialogContentPrimitive;
export const DialogHeader = DialogHeaderPrimitive;
export const DialogTitle = DialogTitlePrimitive;
export const DialogFooter = DialogFooterPrimitive;
// Some callsites use <DialogTrigger asChild> like shadcn/Radix.
// base-ui's AlertDialog.Trigger doesn't expose that prop type, so we loosen it.
export function DialogTrigger(props: any) {
  return <DialogTriggerPrimitive {...props} />;
}


