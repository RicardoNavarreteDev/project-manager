
import api from "../lib/axios";
import { dashboardProjectSchema, editProjectSchema, Project, ProjectFormData, projectSchema } from "../types";
import { parseOrThrow, throwApiError } from "@/lib/api";

export async function createProject(formData: ProjectFormData) {
    try {
        const { data } = await api.post('/projects', formData)
        return data 
    } catch (error) {
        throwApiError(error)
    }
}

export async function getProjects() {

    try {
        const { data } = await api('/projects')
        return parseOrThrow(dashboardProjectSchema, data)
    } catch (error) {
        throwApiError(error)
    }
}

export async function getProjectById(id: Project['_id']) {
    try {
        const { data } = await api(`/projects/${id}`)
        return parseOrThrow(editProjectSchema, data)
    } catch (error) {
        throwApiError(error)
    }
}

export async function getFullProject(id: Project['_id']) {
    try {
        const { data } = await api(`/projects/${id}`)
        return parseOrThrow(projectSchema, data)
    } catch (error) {
        throwApiError(error)
    }
}

type ProjectAPIType = {
    formData: ProjectFormData
    projectId: Project['_id']
}
export async function updateProject({formData, projectId} : ProjectAPIType) {
    try {
        const { data } = await api.put<string>(`/projects/${projectId}`, formData)
        return data
    } catch (error) {
        throwApiError(error)
    }
}

export async function deleteProject(id: Project['_id']) {
    try {
        const url = `/projects/${id}`
        const { data } = await api.delete<string>(url)
        return data
    } catch (error) {
        throwApiError(error)
    }
}
