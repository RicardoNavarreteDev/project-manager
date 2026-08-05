import { Navigate, useParams } from "react-router-dom"
import { useQuery } from "@tanstack/react-query";
import { getTaskById } from "@/api/TaskAPI";
import EditTaskModal from "./EditTaskModal";

type EditTaskDataProps = {
     taskId: string | null
     onClose: () => void
}

export default function EditTaskData({ taskId, onClose }: EditTaskDataProps) {

     const params = useParams()
     const projectId = params.projectId!

     const {data, isError} = useQuery({
          queryKey: ['task', taskId],
          queryFn: () => getTaskById({projectId, taskId: taskId!}),
          enabled: !!taskId,
          retry: false    
     })
     if(isError) return <Navigate to={'/404'}/>
     if(data && taskId) return <EditTaskModal data={data} taskId={taskId} onClose={onClose} />

     return null
}
