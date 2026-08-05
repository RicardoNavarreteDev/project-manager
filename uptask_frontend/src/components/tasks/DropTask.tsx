import { useDroppable } from "@dnd-kit/core"

type DropTaskProps = {
    status: string
    children: React.ReactNode
}

export default function DropTask({status, children} : DropTaskProps) {

    const { isOver, setNodeRef} = useDroppable({
        id: status
    })

  return (
    <div
        ref={setNodeRef}
        className={`mt-4 min-h-[10rem] rounded-[18px] transition-colors ${isOver ? 'bg-[rgba(47,127,121,0.08)] ring-2 ring-[rgba(47,127,121,0.18)]' : ''}`}
    >
        {children}
    </div>
  )
}
