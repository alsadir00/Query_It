import { Request, Response } from "express";
import { UserService } from "./user.service";


export class UserController {

    private userService = new UserService()


    register = async (req: Request, res: Response) => {
        try {
            const result = await this.userService.register(req.body)
            res.status(201).json(result)
        } catch (e: any) {
            res.status(400).json({ message: e.message })
        }
    }

    login = async (req: Request, res: Response) => {
        try {
            const result = await this.userService.login(req.body)
            res.status(200).json(result)
        } catch (e: any) {
            res.status(400).json({ message: e.message })
        }
    } 

}