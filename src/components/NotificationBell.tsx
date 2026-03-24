import { useState, useRef, useEffect } from "react";
import { Bell, AlertTriangle, TrendingDown, TrendingUp, Info } from "lucide-react";

export interface Notification {
  id: string;
  type: "risk_change" | "improvement" | "alert" | "info";
  title: string;
  message: string;
  date: string;
  read: boolean;
}

const iconMap = {
  risk_change: <AlertTriangle className="w-4 h-4 text-destructive shrink-0" />,
  improvement: <TrendingUp className="w-4 h-4 text-pulse-green shrink-0" />,
  alert: <TrendingDown className="w-4 h-4 text-pulse-orange shrink-0" />,
  info: <Info className="w-4 h-4 text-primary shrink-0" />,
};

interface Props {
  notifications: Notification[];
}

export function NotificationBell({ notifications }: Props) {
  const [open, setOpen] = useState(false);
  const [readIds, setReadIds] = useState<Set<string>>(new Set());
  const ref = useRef<HTMLDivElement>(null);

  const unreadCount = notifications.filter((n) => !n.read && !readIds.has(n.id)).length;

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  const handleOpen = () => {
    setOpen((v) => !v);
    if (!open) {
      setReadIds(new Set(notifications.map((n) => n.id)));
    }
  };

  return (
    <div className="relative" ref={ref}>
      <button
        onClick={handleOpen}
        className="relative p-2 rounded-md hover:bg-accent transition-colors"
        aria-label="Notifications"
      >
        <Bell className="w-5 h-5 text-muted-foreground" />
        {unreadCount > 0 && (
          <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 bg-destructive text-destructive-foreground text-[10px] font-bold rounded-full flex items-center justify-center leading-none">
            {unreadCount}
          </span>
        )}
      </button>

      {open && (
        <div className="absolute right-0 top-full mt-2 w-80 sm:w-96 bg-card border rounded-xl shadow-lg z-50 overflow-hidden">
          <div className="px-4 py-3 border-b bg-muted/30">
            <h4 className="text-sm font-semibold text-foreground">Notifications</h4>
            <p className="text-xs text-muted-foreground">{unreadCount} new update{unreadCount !== 1 ? "s" : ""}</p>
          </div>
          <div className="max-h-80 overflow-y-auto divide-y divide-border">
            {notifications.length === 0 ? (
              <p className="text-sm text-muted-foreground p-4 text-center">No notifications yet</p>
            ) : (
              notifications.map((n) => (
                <div
                  key={n.id}
                  className={`px-4 py-3 flex gap-3 items-start transition-colors ${
                    !n.read && !readIds.has(n.id) ? "bg-primary/5" : ""
                  }`}
                >
                  <div className="mt-0.5">{iconMap[n.type]}</div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground leading-tight">{n.title}</p>
                    <p className="text-xs text-muted-foreground mt-0.5 leading-relaxed">{n.message}</p>
                    <p className="text-[10px] text-muted-foreground/60 mt-1">{n.date}</p>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      )}
    </div>
  );
}
