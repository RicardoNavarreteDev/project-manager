import api from "../lib/axios";
import { ChecklistItem, ChecklistItemFormData, Project, Task, TaskFormData, taskSchema } from "../types";
import { parseOrThrow, throwApiError } from "@/lib/api";

type TaskAPI = {
    formData: TaskFormData
    checklistFormData: ChecklistItemFormData
    projectId: Project['_id']
    taskId: Task['_id']
    checklistItemId: ChecklistItem['_id']
    status: Task['status']
}

export async function createTask({formData, projectId} : Pick <TaskAPI, 'formData' | 'projectId'>) {
    try {
        const url = `/projects/${projectId}/tasks`
        const {data} = await api.post<string>(url, formData)
        return data
    } catch (error) {
        throwApiError(error)
    }
}

export async function getTaskById({projectId, taskId} : Pick <TaskAPI, 'projectId' | 'taskId'>) {
    try {
        const url = `projects/${projectId}/tasks/${taskId}`
        const { data } = await api.get(url)
        return parseOrThrow(taskSchema, data)
    } catch (error) {
        throwApiError(error)
    }
}

export async function updateTask({projectId, taskId, formData}: Pick <TaskAPI, 'projectId' | 'taskId' | 'formData'>) {
    try {
        const url = `projects/${projectId}/tasks/${taskId}`
        const { data } = await api.put<string>(url, formData)
        return data
        
    } catch (error) {
        throwApiError(error)
    }
}

export async function deleteTask({projectId, taskId} : Pick <TaskAPI, 'projectId' | 'taskId'>) {
    try {
        const url = `projects/${projectId}/tasks/${taskId}`
        const { data } = await api.delete<string>(url)
        return data
        
    } catch (error) {
        throwApiError(error)
    }
}

export async function updateStatus({projectId, taskId, status} : Pick <TaskAPI, 'projectId' | 'taskId' | 'status'>) {
    try {
        const url = `projects/${projectId}/tasks/${taskId}/status`
        const { data } = await api.post<string>(url, {status})
        return data
        
    } catch (error) {
        throwApiError(error)
    }
}

export async function addChecklistItem({projectId, taskId, checklistFormData}: Pick<TaskAPI, 'projectId' | 'taskId' | 'checklistFormData'>) {
    try {
        const url = `projects/${projectId}/tasks/${taskId}/checklist`
        const { data } = await api.post<string>(url, checklistFormData)
        return data
    } catch (error) {
        throwApiError(error)
    }
}

export async function updateChecklistItem({projectId, taskId, checklistItemId, title, completed}: Pick<TaskAPI, 'projectId' | 'taskId' | 'checklistItemId'> & { title?: string, completed?: boolean }) {
    try {
        const url = `projects/${projectId}/tasks/${taskId}/checklist/${checklistItemId}`
        const { data } = await api.put<string>(url, { title, completed })
        return data
    } catch (error) {
        throwApiError(error)
    }
}

export async function deleteChecklistItem({projectId, taskId, checklistItemId}: Pick<TaskAPI, 'projectId' | 'taskId' | 'checklistItemId'>) {
    try {
        const url = `projects/${projectId}/tasks/${taskId}/checklist/${checklistItemId}`
        const { data } = await api.delete<string>(url)
        return data
    } catch (error) {
        throwApiError(error)
    }
}

