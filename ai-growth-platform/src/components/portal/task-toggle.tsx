import { toggleTask } from "@/lib/portal/actions";
import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

/** Checkbox-style button that marks a client task done/undone (server action, works without JS). */
export function TaskToggle({ id, done, label }: { id: string; done: boolean; label: string }) {
  return (
    <form action={toggleTask}>
      <input type="hidden" name="id" value={id} />
      <input type="hidden" name="done" value={done ? "0" : "1"} />
      <button
        aria-label={label}
        aria-pressed={done}
        className={cn("grid size-6 place-items-center rounded-full border-2 transition", done ? "border-fuchsia-brand bg-fuchsia-brand text-white" : "border-blush hover:border-fuchsia-brand")}
      >
        {done && <Icon name="check" className="size-3.5" />}
      </button>
    </form>
  );
}
