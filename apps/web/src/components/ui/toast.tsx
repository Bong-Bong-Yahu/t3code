// Keelson: no toast stack. A toast is still added to the manager the way it always was (546 call
// sites are unchanged), but only an error or a warning is drawn, as one short title with a close
// button. Every other toast is closed as it arrives, so nothing waits in the manager.
import { Toast } from "@base-ui/react/toast";
import { useGT } from "gt-react";
import { useEffect, type ComponentPropsWithoutRef, type ReactNode } from "react";
import { type ScopedThreadRef, type ThreadId } from "@t3tools/contracts";
import { CircleAlertIcon, TriangleAlertIcon, XIcon } from "lucide-react";

export type ThreadToastData = {
  threadRef?: ScopedThreadRef | null;
  threadId?: ThreadId | null;
  leadingIcon?: ReactNode;
  tooltipStyle?: boolean;
  onClose?: (() => void) | undefined;
  dismissAfterVisibleMs?: number;
  hideCopyButton?: boolean;
  additionalActions?: ReadonlyArray<{
    id: string;
    props: ComponentPropsWithoutRef<"button">;
  }>;
  secondaryActionProps?: ComponentPropsWithoutRef<"button">;
  secondaryActionVariant?:
    | "default"
    | "destructive"
    | "destructive-outline"
    | "ghost"
    | "link"
    | "outline"
    | "secondary";
  /** The description is written for the user and must be read whole, so long errors keep it unclamped. */
  fullDescription?: boolean;
  expandableContent?: ReactNode;
  expandableLabels?: { expand?: string; collapse?: string };
  expandableDescriptionTrigger?: boolean;
  actionLayout?: "inline" | "stacked-end";
  actionVariant?:
    | "default"
    | "destructive"
    | "destructive-outline"
    | "ghost"
    | "link"
    | "outline"
    | "secondary";
};

type BaseToastManager = ReturnType<typeof Toast.createToastManager<ThreadToastData>>;
type ToastManagerListener = Parameters<BaseToastManager[" subscribe"]>[0];
type ToastManagerEvent = Parameters<ToastManagerListener>[0];

/**
 * base-ui's manager drops events while no provider is subscribed. App services raise toasts
 * from before the first render (and while the root error view replaces the providers), so hold
 * those until a provider listens.
 */
function createBufferedToastManager(): BaseToastManager {
  const manager = Toast.createToastManager<ThreadToastData>();
  const listeners = new Set<ToastManagerListener>();
  const pending: ToastManagerEvent[] = [];
  manager[" subscribe"]((event) => {
    if (listeners.size === 0) {
      pending.push(event);
      return;
    }
    for (const listener of listeners) listener(event);
  });
  return {
    ...manager,
    " subscribe"(listener) {
      listeners.add(listener);
      for (const event of pending.splice(0)) listener(event);
      return () => {
        listeners.delete(listener);
      };
    },
  };
}

const toastManager = createBufferedToastManager();
const anchoredToastManager = createBufferedToastManager();

const DRAWN_TYPES: ReadonlySet<string | undefined> = new Set(["error", "warning"]);

function KeelsonNotice() {
  const { toasts, close } = Toast.useToastManager<ThreadToastData>();
  const gt = useGT();
  const drawn = toasts.filter((toast) => DRAWN_TYPES.has(toast.type));
  // oxlint-disable-next-line t3code/no-unreasoned-state-sync -- no stack draws these; closing them here stops the manager holding them
  useEffect(() => {
    for (const toast of toasts) if (!DRAWN_TYPES.has(toast.type)) close(toast.id);
  }, [toasts, close]);

  const latest = drawn.at(-1);
  if (latest === undefined) return null;
  const isWarning = latest.type === "warning";
  return (
    <div
      className="pointer-events-none fixed inset-x-0 top-(--workspace-topbar-height) z-100 flex justify-center px-4 pt-3"
      data-slot="toast-viewport"
    >
      <div
        className="pointer-events-auto flex max-w-[min(90vw,28rem)] items-center gap-3 rounded-2xl border border-border bg-popover px-4 py-2.5 text-sm text-popover-foreground shadow-lg"
        role={isWarning ? "status" : "alert"}
      >
        {isWarning ? (
          <TriangleAlertIcon className="size-4 shrink-0 text-warning" />
        ) : (
          <CircleAlertIcon className="size-4 shrink-0 text-destructive" />
        )}
        <span className="min-w-0 break-words">{latest.title}</span>
        <button
          aria-label={gt`Dismiss`}
          className="shrink-0 opacity-60 hover:opacity-100"
          onClick={() => close(latest.id)}
          type="button"
        >
          <XIcon className="size-4" />
        </button>
      </div>
    </div>
  );
}

function ToastProvider(props: Toast.Provider.Props) {
  return (
    <Toast.Provider toastManager={toastManager} {...props}>
      {props.children}
      <KeelsonNotice />
    </Toast.Provider>
  );
}

function AnchoredToastProvider(props: Toast.Provider.Props) {
  return (
    <Toast.Provider toastManager={anchoredToastManager} {...props}>
      {props.children}
      <KeelsonNotice />
    </Toast.Provider>
  );
}

export { stackedThreadToast } from "./toastHelpers";
export type { StackedThreadToastOptions } from "./toastHelpers";

export { ToastProvider, toastManager, AnchoredToastProvider, anchoredToastManager };
