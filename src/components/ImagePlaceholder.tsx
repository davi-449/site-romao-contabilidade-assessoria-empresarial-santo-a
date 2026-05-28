import { ImageIcon } from "lucide-react";
import { cn } from "../lib/utils";

interface ImagePlaceholderProps {
  text: string;
  className?: string;
}

export function ImagePlaceholder({ text, className }: ImagePlaceholderProps) {
  return (
    <div className={cn("flex flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl animate-pulse text-slate-400 border border-slate-700/50", className)}>
      <ImageIcon className="w-12 h-12 mb-3 opacity-50 text-brand-gold" />
      <span className="text-sm font-medium tracking-wide uppercase text-brand-gold/70">{text}</span>
    </div>
  );
}