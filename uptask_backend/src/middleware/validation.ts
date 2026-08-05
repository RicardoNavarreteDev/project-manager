import { Request, Response, NextFunction } from "express"
import { validationResult } from "express-validator"

export const handleInputErrors = (req: Request, res: Response, next: NextFunction) => {
    let errors = validationResult(req)
    if(!errors.isEmpty()){
        const issues = errors.array()
        res.status(400).json({ error: issues[0].msg, errors: issues })
        return
    }
    next()
    return;
}
