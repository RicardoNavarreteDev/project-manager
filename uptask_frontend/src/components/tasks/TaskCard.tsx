import { useParams } from "react-router-dom";
import { TaskProject } from "@/types/index";
import { useDraggable } from "@dnd-kit/core";


type TaskCardProps = {
  task: TaskProject;
  onViewTask: (taskId: string) => void
};

export default function TaskCard({ task, onViewTask }: TaskCardProps) {

  const { attributes, listeners, setNodeRef, transform } = useDraggable({
    id: task._id
  })
  useParams()

  const completedChecklistItems = task.checklist.filter((item) => item.completed).length
  const totalChecklistItems = task.checklist.length

  const style = transform ? {
      transform: `translate3d(${transform.x}px, ${transform.y}px, 0)`,
      zIndex: 20,
      boxShadow: '0 24px 70px rgba(17,32,49,0.18)'
  } : undefined

  return (
    <li
      ref={setNodeRef}
      style={style}
      className="rounded-[18px] border border-slate-900/10 bg-[rgba(255,255,255,0.96)] p-3 text-slate-900 shadow-[0_10px_25px_rgba(17,32,49,0.08)]"
    >
      <button
        type="button"
        {...listeners}
        {...attributes}
        className="min-w-0 w-full rounded-[14px] text-left focus:outline-none cursor-grab active:cursor-grabbing [transition:none]"
        onClick={() => onViewTask(task._id)}
      >
        <div className="text-slate-500">
          <span className="text-sm font-medium leading-6 text-slate-800">
            {task.name}
          </span>
        </div>

        {totalChecklistItems > 0 ? (
          <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-4 w-4" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M7 7h10M7 17h6" />
            </svg>
            <span>{completedChecklistItems}/{totalChecklistItems}</span>
          </div>
        ) : null}
      </button>
    </li>
  );
}
