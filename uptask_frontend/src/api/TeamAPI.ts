import api from "../lib/axios";
import { Project, TeamMember, TeamMemberForm, teamMembersSchema } from "../types";
import { parseOrThrow, throwApiError } from "@/lib/api";

export async function findUserByEmail({projectId, formData} : {projectId: Project['_id'], formData: TeamMemberForm}) {
    try {
        const url = `/projects/${projectId}/team/find`
        const {data} = await api.post(url, formData)
        return data      
    } catch (error) {
        throwApiError(error)
    }
}

export async function addUserToProject({projectId, id} : {projectId: Project['_id'], id: TeamMember['_id']}) {
    try {
        const url = `/projects/${projectId}/team`
        const {data} = await api.post(url, {id})
        return data      
    } catch (error) {
        throwApiError(error)
    }
}

export async function getProjectTeam(projectId: Project['_id']) {
    try {
        const url = `/projects/${projectId}/team`
        const {data} = await api<string>(url)
        return parseOrThrow(teamMembersSchema, data)
    } catch (error) {
        throwApiError(error)
    }
}

export async function removeUserFromProject({projectId, userId} : {projectId: Project['_id'], userId: TeamMember['_id']}) {
    try {
        const url = `/projects/${projectId}/team/${userId}`
        const {data} = await api.delete<string>(url)
        return data      
    } catch (error) {
        throwApiError(error)
    }
}

