import { updateCurrentUserPasswordForm, UserProfileForm } from "../types";
import api from "../lib/axios";
import { throwApiError } from "@/lib/api";

export async function updateProfile(formData: UserProfileForm) {
    try {
        const { data } = await api.put<string>('/auth/profile', formData)
        return data
    } catch (error) {
        throwApiError(error)
    }
}

export async function changePassword(formData: updateCurrentUserPasswordForm) {
    try {
        const { data } = await api.post<string>('/auth/update-password', formData)
        return data
    } catch (error) {
        throwApiError(error)
    }
}
