import type { Request, Response, NextFunction } from "express";
import Project, { IProject } from "../models/Project";

declare global {
    namespace Express {
        interface Request {
            project: IProject
        }
    }
}

export async function projectExists(req: Request, res: Response, next: NextFunction){
    try {
        const { projectId } = req.params
        const project = await Project.findById(projectId)
        if(!project){
            const error = new Error('Proyecto no encontrado')
            res.status(404).json({ error: error.message})
            return
        }
        req.project = project
        next()
    } catch (error) {
        res.status(500).json({error: 'Hubo un error'})
    }
}

export function hasProjectAccess(req: Request, res: Response, next: NextFunction) {
    const userId = req.user.id.toString()
    const hasAccess = req.project.manager.toString() === userId || req.project.team.some(member => member.toString() === userId)

    if(!hasAccess){
        res.status(403).json({ error: 'Acción no válida'})
        return
    }

    next()
}

export function requireProjectManager(req: Request, res: Response, next: NextFunction) {
    if(req.project.manager.toString() !== req.user.id.toString()){
        res.status(403).json({ error: 'Acción no válida'})
        return
    }

    next()
}
