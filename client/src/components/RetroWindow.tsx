import { X, Minus, Square } from "lucide-react";

interface RetroWindowProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  titleBarColor?: string;
  onClose?: () => void;
  showControls?: boolean;
}

export function RetroWindow({
  title,
  children,
  className = "",
  titleBarColor,
  onClose,
  showControls = true,
}: RetroWindowProps) {
  const titleStyle = titleBarColor
    ? { background: titleBarColor }
    : { background: "var(--win98-title-bar)" };

  return (
    <div className={`win98-raised ${className}`}>
      <div
        className="px-2 py-1 flex items-center justify-between gap-2 select-none"
        style={titleStyle}
      >
        <span className="text-white font-bold text-sm truncate">{title}</span>
        {showControls && (
          <div className="flex items-center gap-0.5 shrink-0">
            <button
              className="win98-raised w-5 h-4 flex items-center justify-center text-black"
              data-testid="button-window-minimize"
            >
              <Minus className="w-3 h-3" />
            </button>
            <button
              className="win98-raised w-5 h-4 flex items-center justify-center text-black"
              data-testid="button-window-maximize"
            >
              <Square className="w-2.5 h-2.5" />
            </button>
            <button
              onClick={onClose}
              className="win98-raised w-5 h-4 flex items-center justify-center text-black"
              data-testid="button-window-close"
            >
              <X className="w-3 h-3" />
            </button>
          </div>
        )}
      </div>
      <div className="p-3 bg-card">{children}</div>
    </div>
  );
}

export function RetroPanel({
  children,
  className = "",
  inset = false,
}: {
  children: React.ReactNode;
  className?: string;
  inset?: boolean;
}) {
  return (
    <div className={`${inset ? "win98-inset" : "win98-raised"} ${className}`}>
      {children}
    </div>
  );
}
