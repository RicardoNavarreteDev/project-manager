import { Request, Response, NextFunction } from "express"
import  jwt  from "jsonwebtoken"
import User, { IUser } from "../models/User"
import { env } from "../config/env"

declare global {
    namespace Express{
        interface Request{
            user?: IUser
        }
    }
}

export const authenticate = async (req: Request, res: Response, next: NextFunction) => {
    
    const bearer = req.headers.authorization
    if(!bearer){
        const error = new Error('No autorizado')
        res.status(401).json({error:error.message})
        return
    }
    const [, token] = bearer.split(' ')
    if(!token){
        res.status(401).json({error: 'No autorizado'})
        return
    }
    try {
        const decoded = jwt.verify(token, env.JWT_SECRET)
        if(typeof decoded === 'object' && decoded.id){
            const user = await User.findById(decoded.id).select('_id name email avatar')
            if(user){
                req.user = user
                next()
            } else {
                res.status(401).json({error: 'Token no válido'})
            }
            
        }
        
        
    } catch (error) {
        res.status(401).json({error: 'Token no válido'})
    }
}
