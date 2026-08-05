import { Task } from "@/types/index";
import AddNoteForm from "./AddNoteForm";
import NoteDetail from "./NoteDetail";

type NotesPanelProps = {
  notes: Task['notes']
  taskId: string
}

export default function NotesPanel({notes, taskId}: NotesPanelProps) {
  return (
    <>
        <AddNoteForm taskId={taskId}/>
        <div className="mt-10 space-y-4">
            {notes.length ? (
              <>
                <p className="section-title text-3xl sm:text-4xl">Notas</p>
                {notes.map(note => <NoteDetail key={note._id} note={note} taskId={taskId}/>) }
              </>
            ) : <p className="panel-surface py-8 text-center text-sm text-slate-500">No hay Notas</p>}
        </div>
    </>
  )
}
