import ErrorMessage from "../ErrorMessage"
import { UseFormRegister, FieldErrors } from "react-hook-form";
import {ProjectFormData} from 'types'

type ProjectFormProps = {
    register: UseFormRegister<ProjectFormData>
    errors: FieldErrors<ProjectFormData>
}

export default function ProjectForm({errors, register}: ProjectFormProps) {
    return (
        <>
            <div className="form-field">
                <label htmlFor="projectName" className="form-label">
                    Nombre del Proyecto
                </label>
                <input
                    id="projectName"
                    className="form-input"
                    type="text"
                    placeholder="Nombre del Proyecto"
                    {...register("projectName", {
                        required: "El Titulo del Proyecto es obligatorio",
                    })}
                />

                {errors.projectName && (
                    <ErrorMessage>{errors.projectName.message}</ErrorMessage>
                )}
            </div>

            <div className="form-field">
                <label htmlFor="clientName" className="form-label">
                    Nombre Cliente
                </label>
                <input
                    id="clientName"
                    className="form-input"
                    type="text"
                    placeholder="Nombre del Cliente"
                    {...register("clientName", {
                        required: "El Nombre del Cliente es obligatorio",
                    })}
                />

                {errors.clientName && (
                    <ErrorMessage>{errors.clientName.message}</ErrorMessage>
                )}
            </div>

            <div className="form-field">
                <label htmlFor="description" className="form-label">
                    Descripción
                </label>
                <textarea
                    id="description"
                    className="form-input min-h-36"
                    placeholder="Descripción del Proyecto"
                    {...register("description", {
                        required: "Una descripción del proyecto es obligatoria"
                    })}
                />

                {errors.description && (
                    <ErrorMessage>{errors.description.message}</ErrorMessage>
                )}
            </div>
        </>
    )
}
