import type { ReactNode } from "react";

/** A glass window with macOS-style traffic lights. Used all over the site. */
export function MacWindow({ title, children, className = "", onClose }: {
  title: string; children: ReactNode; className?: string; onClose?: () => void;
}) {
  return (
    <div className={`glass rounded-2xl overflow-hidden ${className}`}>
      <div className="relative flex items-center gap-2 border-b border-line px-4 py-3">
        {onClose
          ? <button onClick={onClose} aria-label="Close window" className="group grid h-3.5 w-3.5 place-items-center rounded-full bg-[#ff5f57] text-[10px] leading-none text-black/70">×</button>
          : <i className="h-3 w-3 rounded-full bg-[#ff5f57]" />}
        <i className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <i className="h-3 w-3 rounded-full bg-[#28c840]" />
        <span className="mono pointer-events-none absolute inset-x-16 truncate text-center">{title}</span>
      </div>
      {children}
    </div>
  );
}
